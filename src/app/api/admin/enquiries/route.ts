import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { isSupabaseServerConfigured } from "@/lib/supabase/server";
import { COURSE_SLUGS, ENQUIRY_STATUSES } from "@/lib/validation";

export async function GET(request: NextRequest) {
  if (!isSupabaseServerConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  const { supabase, user, isAdmin } = await requireAdminUser();
  if (!user || !isAdmin) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: user ? 403 : 401 }
    );
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const course = searchParams.get("course");
  const q = searchParams.get("q")?.trim();

  let query = supabase
    .from("enquiries")
    .select(
      "id, reference_code, full_name, phone, email, course_slug, course_name, last_qualification, city_or_district, message, preferred_contact, status, utm_source, utm_medium, utm_campaign, landing_page, follow_up_date, assigned_note, created_at, updated_at"
    )
    .order("created_at", { ascending: false })
    .limit(500);

  if (status && (ENQUIRY_STATUSES as readonly string[]).includes(status)) {
    query = query.eq("status", status);
  }

  if (course && (COURSE_SLUGS as readonly string[]).includes(course)) {
    query = query.eq("course_slug", course);
  }

  if (q && q.length >= 2) {
    const safeQ = q.replace(/[%_,()]/g, "");
    query = query.or(
      `full_name.ilike.%${safeQ}%,phone.ilike.%${safeQ}%,reference_code.ilike.%${safeQ}%,city_or_district.ilike.%${safeQ}%`
    );
  }

  const { data, error } = await query;
  if (error) {
    console.error("Failed to fetch enquiries:", error);
    return NextResponse.json(
      { ok: false, error: "Could not load enquiries." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, enquiries: data ?? [] });
}
