import { NextRequest, NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";
import { adminAddNoteSchema } from "@/lib/validation";

export async function GET(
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

  const { data, error } = await supabase
    .from("enquiry_notes")
    .select("id, enquiry_id, author_email, note, created_at")
    .eq("enquiry_id", id)
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Could not load notes." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, notes: data ?? [] });
}

export async function POST(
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

  const parsed = adminAddNoteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid note." },
      { status: 422 }
    );
  }

  const { data, error } = await supabase
    .from("enquiry_notes")
    .insert({
      enquiry_id: id,
      author_email: user.email ?? "admin",
      note: parsed.data.note,
    })
    .select("id, enquiry_id, author_email, note, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Could not save note." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true, note: data }, { status: 201 });
}
