import { z } from "zod";

export const COURSE_SLUGS = [
  "medical-laboratory-technology",
  "physiotherapy",
  "nursing-gda",
] as const;

export const QUALIFICATIONS = [
  "10th Pass",
  "+2 (12th) Pass",
  "Graduate / Other",
] as const;

export const CONTACT_MODES = ["phone", "whatsapp", "campus_visit"] as const;

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "counselled",
  "campus_visit",
  "enrolled",
  "closed",
] as const;

export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name is too long."),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, ""))
    .refine(
      (v) => /^[6-9]\d{9}$/.test(v),
      "Enter a valid 10-digit Indian mobile number."
    ),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address.")
    .max(180)
    .optional()
    .or(z.literal("")),
  courseSlug: z.enum(COURSE_SLUGS, {
    errorMap: () => ({ message: "Please select a course." }),
  }),
  lastQualification: z.enum(QUALIFICATIONS, {
    errorMap: () => ({ message: "Please select your last qualification." }),
  }),
  cityOrDistrict: z
    .string()
    .trim()
    .max(100, "City or district is too long.")
    .optional()
    .or(z.literal("")),
  preferredContact: z.enum(CONTACT_MODES).default("phone"),
  message: z
    .string()
    .trim()
    .max(1000, "Message must be under 1000 characters.")
    .optional()
    .or(z.literal("")),
  consentAccepted: z.literal(true, {
    errorMap: () => ({
      message: "Please agree to be contacted regarding your admission enquiry.",
    }),
  }),
  // Honeypot anti-spam field — must stay empty
  website: z.string().max(0, "Spam detected").optional().or(z.literal("")),
  // Attribution fields
  utmSource: z.string().trim().max(100).optional().or(z.literal("")),
  utmMedium: z.string().trim().max(100).optional().or(z.literal("")),
  utmCampaign: z.string().trim().max(150).optional().or(z.literal("")),
  landingPage: z.string().trim().max(250).optional().or(z.literal("")),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const adminUpdateEnquirySchema = z.object({
  status: z.enum(ENQUIRY_STATUSES).optional(),
  follow_up_date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD date format.")
    .nullable()
    .optional(),
  assigned_note: z.string().trim().max(1000).nullable().optional(),
});

export const adminAddNoteSchema = z.object({
  note: z.string().trim().min(1, "Note cannot be empty.").max(1000),
});

export const STATUS_META: Record<
  EnquiryStatus,
  { label: string; className: string }
> = {
  new: {
    label: "New",
    className: "bg-[#E8F1F8] text-[#124B79] border-[#BFD7EC]",
  },
  contacted: {
    label: "Contacted",
    className: "bg-[#FEF6E0] text-[#855B0A] border-[#EDD38B]",
  },
  counselled: {
    label: "Counselled",
    className: "bg-[#EEEAF6] text-[#4C327A] border-[#D3C6EA]",
  },
  campus_visit: {
    label: "Campus Visit",
    className: "bg-[#E6F4EE] text-[#145B38] border-[#B6DFCA]",
  },
  enrolled: {
    label: "Enrolled",
    className: "bg-[#0A2447] text-[#F6F5F1] border-[#0A2447]",
  },
  closed: {
    label: "Closed",
    className: "bg-[#ECEAE2] text-[#515862] border-[#D3D0C5]",
  },
};
