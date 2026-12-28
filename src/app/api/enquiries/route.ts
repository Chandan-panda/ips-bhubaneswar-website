import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCourseBySlug } from "@/data/courses";
import { sendLeadNotificationEmail } from "@/lib/email";
import {
  createAdminSupabase,
  isSupabaseAdminConfigured,
} from "@/lib/supabase/admin";
import { enquirySchema } from "@/lib/validation";

function hashClientIp(request: NextRequest): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");
  const ip = forwarded?.split(",")[0]?.trim() || realIp || "";
  if (!ip) return null;
  const salt = process.env.SUPABASE_SECRET_KEY ?? "ips-bhubaneswar-local-salt";
  return crypto.createHash("sha256").update(`${ip}:${salt}`).digest("hex");
}

function generateLocalReference(): string {
  const year = new Date().getFullYear();
  const rand = crypto.randomInt(1000, 9999);
  return `IPS-${year}-${rand}`;
}

export async function POST(request: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    // Silent OK if honeypot tripped (don't coach spam bots)
    if (fieldErrors.website) {
      return NextResponse.json({
        ok: true,
        referenceCode: generateLocalReference(),
        persisted: false,
      });
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 422 }
    );
  }

  const input = parsed.data;
  const course = getCourseBySlug(input.courseSlug);
  if (!course) {
    return NextResponse.json(
      { ok: false, error: "Selected course was not found." },
      { status: 400 }
    );
  }

  const clientHash = hashClientIp(request);

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Enquiry database is not yet connected. Please contact us directly on WhatsApp or call +91 93371 29525 while setup finishes.",
        code: "BACKEND_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }

  try {
    const supabase = createAdminSupabase();
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();

    // Sliding-window rate limit (max 5 submissions per hour per hashed IP)
    if (clientHash) {
      const { count, error: countErr } = await supabase
        .from("enquiries")
        .select("id", { count: "exact", head: true })
        .eq("client_hash", clientHash)
        .gte("created_at", oneHourAgo);

      if (!countErr && (count ?? 0) >= 5) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Too many enquiries submitted from this connection. Please wait an hour or message us directly on WhatsApp.",
          },
          { status: 429 }
        );
      }
    }

    // Duplicate protection: same phone + course within 2 minutes returns existing ref cleanly
    const twoMinutesAgo = new Date(Date.now() - 2 * 60 * 1000).toISOString();
    const { data: recentDup } = await supabase
      .from("enquiries")
      .select("reference_code")
      .eq("phone", input.phone)
      .eq("course_slug", course.slug)
      .gte("created_at", twoMinutesAgo)
      .limit(1)
      .maybeSingle();

    if (recentDup?.reference_code) {
      return NextResponse.json(
        {
          ok: true,
          referenceCode: recentDup.reference_code,
          duplicate: true,
          courseName: course.name,
        },
        { status: 200 }
      );
    }

    const { data: inserted, error: insertError } = await supabase
      .from("enquiries")
      .insert({
        full_name: input.fullName,
        phone: input.phone,
        email: input.email || null,
        course_slug: course.slug,
        course_name: course.name,
        last_qualification: input.lastQualification,
        city_or_district: input.cityOrDistrict || null,
        message: input.message || null,
        preferred_contact: input.preferredContact,
        consent_accepted: true,
        utm_source: input.utmSource || null,
        utm_medium: input.utmMedium || null,
        utm_campaign: input.utmCampaign || null,
        landing_page: input.landingPage || null,
        client_hash: clientHash,
      })
      .select("reference_code, created_at")
      .single();

    if (insertError || !inserted) {
      console.error("Supabase insert failed:", insertError);
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not save your enquiry right now. Please try again or reach us on WhatsApp at +91 93371 29525.",
        },
        { status: 500 }
      );
    }

    // Fire email notification without failing the applicant's response if Resend isn't configured
    await sendLeadNotificationEmail({
      referenceCode: inserted.reference_code,
      fullName: input.fullName,
      phone: input.phone,
      email: input.email || null,
      courseName: course.name,
      lastQualification: input.lastQualification,
      cityOrDistrict: input.cityOrDistrict || null,
      preferredContact: input.preferredContact,
      message: input.message || null,
      utmSource: input.utmSource || null,
      utmCampaign: input.utmCampaign || null,
    });

    return NextResponse.json(
      {
        ok: true,
        referenceCode: inserted.reference_code,
        courseName: course.name,
        createdAt: inserted.created_at,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Enquiry API unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Something went wrong while submitting your enquiry. Please call or WhatsApp +91 93371 29525.",
      },
      { status: 500 }
    );
  }
}
