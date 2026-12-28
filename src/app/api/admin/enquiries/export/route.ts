import { NextResponse } from "next/server";
import { requireAdminUser } from "@/lib/auth";

function csvCell(value: unknown): string {
  const raw = String(value ?? "");
  // Mitigate CSV formula injection (=, +, -, @)
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replaceAll('"', '""')}"`;
}

export async function GET() {
  const { supabase, user, isAdmin } = await requireAdminUser();
  if (!user || !isAdmin) {
    return NextResponse.json(
      { ok: false, error: "Unauthorized" },
      { status: user ? 403 : 401 }
    );
  }

  const { data, error } = await supabase
    .from("enquiries")
    .select(
      "reference_code, created_at, full_name, phone, email, course_name, last_qualification, city_or_district, preferred_contact, status, follow_up_date, utm_source, utm_campaign, message, assigned_note"
    )
    .order("created_at", { ascending: false })
    .limit(5000);

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Failed to export CSV." },
      { status: 500 }
    );
  }

  const headers = [
    "Reference",
    "Submitted At",
    "Full Name",
    "Mobile",
    "Email",
    "Course",
    "Qualification",
    "City / District",
    "Preferred Contact",
    "Status",
    "Follow-up Date",
    "UTM Source",
    "UTM Campaign",
    "Message",
    "Admin Note",
  ];

  const rows = (data ?? []).map((row) =>
    [
      row.reference_code,
      row.created_at,
      row.full_name,
      row.phone,
      row.email,
      row.course_name,
      row.last_qualification,
      row.city_or_district,
      row.preferred_contact,
      row.status,
      row.follow_up_date,
      row.utm_source,
      row.utm_campaign,
      row.message,
      row.assigned_note,
    ]
      .map(csvCell)
      .join(",")
  );

  const csv = [headers.map(csvCell).join(","), ...rows].join("\r\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ips-enquiries-${new Date()
        .toISOString()
        .slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
