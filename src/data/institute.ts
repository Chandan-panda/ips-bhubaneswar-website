export const INSTITUTE = {
  name: "Institute of Paramedical Science",
  shortName: "IPS",
  tagline: "Skilled Professionals for a Healthier Tomorrow",
  trustName: "Odisha Teacher's Education and Training Trust",
  sessionLabel: "Admissions Open · 2027–2028 Session",
  shortSession: "2027–2028",
  phoneDisplay: "+91 93371 29525",
  phoneDigits: "919337129525",
  phoneLocal: "9337129525",
  email: "kpbbsr123@gmail.com",
  officeHours: "Monday – Saturday, 9:30 AM – 5:30 PM",
  address: {
    line1: "C-16, HIG BDA Duplex, Baramunda",
    city: "Bhubaneswar",
    state: "Odisha",
    pin: "751003",
    country: "India",
    full: "C-16, HIG BDA Duplex, Baramunda, Bhubaneswar, Odisha – 751003",
  },
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=C-16+HIG+BDA+Duplex+Baramunda+Bhubaneswar+751003",
  fees: {
    totalInclusive: 20000,
    totalFormatted: "₹20,000",
    admissionComponent: 5000,
    admissionFormatted: "₹5,000",
    tuitionBalance: 15000,
    tuitionBalanceFormatted: "₹15,000",
    note: "Total fee of ₹20,000 per course is inclusive of the ₹5,000 admission fee.",
    installmentNote:
      "Confirm exact installment schedule, examination fees (if any), and refund policy directly with the Admissions Desk during counselling.",
  },
  eligibilitySummary: "10th Pass or +2 (12th) Pass from a recognised Board / Council",
  durationSummary: "1 Year (12 Months) — Theory, Practical & Supervised Exposure",
  documentsRequired: [
    "10th Certificate & Marksheet (photocopy + original for verification)",
    "+2 Certificate & Marksheet (if completed)",
    "Aadhaar Card photocopy (submitted in-office only, never online)",
    "2 recent passport-size colour photographs",
    "Caste Certificate (if applicable)",
  ],
  academicSchedule: [
    {
      period: "Months 1–2",
      phase: "Foundation",
      detail:
        "Orientation, foundational human anatomy, physiology, professional ethics, and safety protocols.",
    },
    {
      period: "Months 3–4",
      phase: "Core Theory",
      detail:
        "Programme-specific core theory units supported by structured classroom demonstrations.",
    },
    {
      period: "Months 5–6",
      phase: "Applied Lab / Ward",
      detail:
        "Subject-specific practical classes, instrument orientation, and guided skill logbooks.",
    },
    {
      period: "Months 7–8",
      phase: "Supervised Practice",
      detail:
        "Advanced practical demonstrations, repetition of core skills, and internal assignments.",
    },
    {
      period: "Months 9–10",
      phase: "Clinical Exposure",
      detail:
        "Supervised hospital, diagnostic lab, or rehabilitation exposure where formally arranged.",
    },
    {
      period: "Month 11",
      phase: "Revision & Records",
      detail:
        "Structured revision, internal practical evaluation, viva preparation, and record completion.",
    },
    {
      period: "Month 12",
      phase: "Final Evaluation",
      detail:
        "Final theory and practical examination as prescribed by the institute and applicable awarding body.",
    },
  ],
  evaluationPattern: [
    { label: "Theory Examination", weight: 40 },
    { label: "Practical Examination", weight: 30 },
    { label: "Clinical / Lab Training", weight: 15 },
    { label: "Internal Assessment", weight: 10 },
    { label: "Attendance & Discipline", weight: 5 },
  ],
  admissionSteps: [
    {
      step: "01",
      title: "Submit Enquiry",
      detail:
        "Share your name, mobile number, and preferred course online in under 60 seconds, or message us on WhatsApp.",
    },
    {
      step: "02",
      title: "Academic Counselling",
      detail:
        "Our Baramunda admissions desk calls to clarify syllabus, eligibility, ₹20,000 fee structure, and batch timings.",
    },
    {
      step: "03",
      title: "Campus Visit & Documents",
      detail:
        "Visit C-16, HIG BDA Duplex with copies of your 10th/+2 marksheet, Aadhaar, and two passport photographs.",
    },
    {
      step: "04",
      title: "Seat Confirmation",
      detail:
        "Complete the physical admission form and remit the ₹5,000 admission fee (adjusted inside the ₹20,000 total fee).",
    },
  ],
  faqs: [
    {
      q: "What is the total fee for each 1-year course?",
      a: "The total course fee is ₹20,000 for each programme, which is inclusive of the ₹5,000 admission fee (leaving ₹15,000 balance). Please confirm installment schedules and any applicable exam or uniform costs with the Admissions Desk before enrolment.",
    },
    {
      q: "Who is eligible to apply for these courses?",
      a: "Candidates who have passed 10th or +2 (12th) from a recognised Board or Council may apply for Medical Laboratory Technology, Physiotherapy, or Nursing (GDA). Bring original marksheets for verification at the time of admission.",
    },
    {
      q: "Should I upload my Aadhaar card or certificates on this website?",
      a: "No. For your privacy and data safety, our online enquiry form only asks for basic contact details and course preference. Documents such as Aadhaar photocopies, marksheets, and passport photos are collected strictly in person at the institute office.",
    },
    {
      q: "Are these courses full-time and how is training structured?",
      a: "Each course follows a 12-month structure blending foundational classroom theory, guided practical demonstrations, skill documentation, and supervised clinical or laboratory exposure where formally arranged.",
    },
    {
      q: "What about certification, affiliation, and independent practice?",
      a: "Exact awarding-body details, qualification titles, and examination rules are confirmed transparently during counselling upon documentary verification. Completing a 1-year foundational/assistant programme prepares learners for supervised support roles and does not grant a licence for independent nursing, physiotherapy, or medical laboratory practice.",
    },
    {
      q: "Where is the campus located in Bhubaneswar?",
      a: "We are located at C-16, HIG BDA Duplex, Baramunda, Bhubaneswar, Odisha – 751003 — easily accessible from Baramunda Bus Stand and NH-16.",
    },
  ],
  disclosure:
    "The curriculum, 12-month schedule, and evaluation weightages presented on this website represent the institute's proposed teaching framework. Exact awarding-body affiliation, approval status, examination rules, clinical training tie-ups, and refund terms must be verified directly with the Admissions Desk prior to enrolment. Completion of a 1-year paramedical or assistant course does not grant a licence for independent medical, nursing, physiotherapy, or diagnostic laboratory practice.",
} as const;

export function buildWhatsAppUrl(customMessage?: string) {
  const defaultMsg =
    "Hello IPS Admissions Desk, I would like information about your 1-year paramedical courses (MLT, Physiotherapy, Nursing GDA) and the admission process.";
  return `https://wa.me/${INSTITUTE.phoneDigits}?text=${encodeURIComponent(
    customMessage ?? defaultMsg
  )}`;
}
