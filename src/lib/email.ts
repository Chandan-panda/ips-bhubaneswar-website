import { Resend } from "resend";
import { INSTITUTE } from "@/data/institute";

interface LeadEmailPayload {
  referenceCode: string;
  fullName: string;
  phone: string;
  email?: string | null;
  courseName: string;
  lastQualification: string;
  cityOrDistrict?: string | null;
  preferredContact: string;
  message?: string | null;
  utmSource?: string | null;
  utmCampaign?: string | null;
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export async function sendLeadNotificationEmail(lead: LeadEmailPayload) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFICATION_EMAIL ?? INSTITUTE.email;
  const from =
    process.env.EMAIL_FROM ?? "IPS Admissions <onboarding@resend.dev>";

  if (!apiKey || apiKey.includes("YOUR_API_KEY")) {
    return { sent: false, reason: "resend_not_configured" };
  }

  const resend = new Resend(apiKey);
  const waReply = `https://wa.me/91${lead.phone}?text=${encodeURIComponent(
    `Hello ${lead.fullName}, thank you for contacting Institute of Paramedical Science regarding ${lead.courseName} (Ref: ${lead.referenceCode}). How can we help you?`
  )}`;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif; color: #1a1d21; max-width: 580px; margin: 0 auto; border: 1px solid #dbd8ce; background: #ffffff;">
      <div style="background: #0a2447; color: #f6f5f1; padding: 20px 24px;">
        <p style="margin: 0; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: #d9a426;">New Admission Enquiry · ${escapeHtml(lead.referenceCode)}</p>
        <h2 style="margin: 6px 0 0; font-size: 20px; font-weight: 600;">${escapeHtml(lead.courseName)}</h2>
      </div>
      <div style="padding: 24px;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #515862; width: 150px; border-bottom: 1px solid #eceae2;">Applicant Name</td><td style="padding: 8px 0; font-weight: 600; border-bottom: 1px solid #eceae2;">${escapeHtml(lead.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #515862; border-bottom: 1px solid #eceae2;">Mobile / WhatsApp</td><td style="padding: 8px 0; font-weight: 600; border-bottom: 1px solid #eceae2;"><a href="tel:+91${escapeHtml(lead.phone)}" style="color: #165a8e;">+91 ${escapeHtml(lead.phone)}</a></td></tr>
          ${lead.email ? `<tr><td style="padding: 8px 0; color: #515862; border-bottom: 1px solid #eceae2;">Email</td><td style="padding: 8px 0; border-bottom: 1px solid #eceae2;">${escapeHtml(lead.email)}</td></tr>` : ""}
          <tr><td style="padding: 8px 0; color: #515862; border-bottom: 1px solid #eceae2;">Last Qualification</td><td style="padding: 8px 0; border-bottom: 1px solid #eceae2;">${escapeHtml(lead.lastQualification)}</td></tr>
          ${lead.cityOrDistrict ? `<tr><td style="padding: 8px 0; color: #515862; border-bottom: 1px solid #eceae2;">City / District</td><td style="padding: 8px 0; border-bottom: 1px solid #eceae2;">${escapeHtml(lead.cityOrDistrict)}</td></tr>` : ""}
          <tr><td style="padding: 8px 0; color: #515862; border-bottom: 1px solid #eceae2;">Preferred Contact</td><td style="padding: 8px 0; border-bottom: 1px solid #eceae2; text-transform: capitalize;">${escapeHtml(lead.preferredContact.replace("_", " "))}</td></tr>
          ${lead.message ? `<tr><td style="padding: 8px 0; color: #515862; border-bottom: 1px solid #eceae2;">Message</td><td style="padding: 8px 0; border-bottom: 1px solid #eceae2;">${escapeHtml(lead.message)}</td></tr>` : ""}
          ${lead.utmSource ? `<tr><td style="padding: 8px 0; color: #515862;">Source / Campaign</td><td style="padding: 8px 0; font-size: 12px; color: #515862;">${escapeHtml(lead.utmSource)}${lead.utmCampaign ? ` / ${escapeHtml(lead.utmCampaign)}` : ""}</td></tr>` : ""}
        </table>
        <div style="margin-top: 22px;">
          <a href="${waReply}" style="display: inline-block; background: #1a7f4b; color: #ffffff; text-decoration: none; padding: 10px 18px; font-size: 13px; font-weight: 600; border-radius: 4px; margin-right: 10px;">Reply on WhatsApp</a>
          <a href="tel:+91${escapeHtml(lead.phone)}" style="display: inline-block; background: #0a2447; color: #ffffff; text-decoration: none; padding: 10px 18px; font-size: 13px; font-weight: 600; border-radius: 4px;">Call Applicant</a>
        </div>
      </div>
      <div style="padding: 14px 24px; background: #f6f5f1; font-size: 12px; color: #515862;">
        Institute of Paramedical Science · Baramunda, Bhubaneswar
      </div>
    </div>
  `;

  try {
    await resend.emails.send({
      from,
      to,
      subject: `[${lead.referenceCode}] New Enquiry: ${lead.fullName} — ${lead.courseName}`,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("Failed to send lead email:", err);
    return { sent: false, reason: "send_failed" };
  }
}
