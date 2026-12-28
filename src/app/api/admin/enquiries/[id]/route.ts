import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { adminUpdateEnquirySchema } from "@/lib/validation";

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { supabase, user, isAdmin } = await requireAdminUser();
  if (!user || !isAdmin) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: user ? 403 : 401 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 }
    );
  }

  const parsed = adminUpdateEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input." },
      { status: 422 }
    );
  }

  const { data, error } = await supabase
    .from("enquiries")
    .update(parsed.data)
    .eq("id", id)
    .select(
      "id, reference_code, status, follow_up_date, assigned_note, updated_at"
    )
    .single();

  if (error) {
    console.error("Failed to update enquiry:", error);
    return NextResponse.json(
      { ok: false, error: "Could not update enquiry." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, enquiry: data });
}

export async function DELETE(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { supabase, user, isAdmin } = await requireAdminUser();
  if (!user || !isAdmin) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: user ? 403 : 401 }
    );
  }

  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) {
    console.error("Failed to delete enquiry:", error);
    return NextResponse.json(
      { ok: false, error: "Could not delete enquiry." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
