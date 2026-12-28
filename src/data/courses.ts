export interface SyllabusUnit {
  number: number;
  title: string;
  topics: string[];
}

export interface PracticalRow {
  topic: string;
  detail: string;
}

export interface Course {
  slug: "medical-laboratory-technology" | "physiotherapy" | "nursing-gda";
  code: string;
  index: string;
  name: string;
  shortName: string;
  subtitle: string;
  duration: string;
  eligibility: string;
  totalFee: string;
  summary: string;
  overview: string;
  scopeNote: string;
  image: string;
  imageAlt: string;
  theoryUnits: SyllabusUnit[];
  practicalTable: PracticalRow[];
  additionalSkills: string[];
  completionOutcomes: string[];
  workSettings: string[];
}

export const COURSES: Course[] = [
  {
    slug: "medical-laboratory-technology",
    code: "IPS-MLT-01",
    index: "01",
    name: "Medical Laboratory Technology",
    shortName: "Medical Lab (MLT)",
    subtitle: "Diagnostics, Pathology & Safe Lab Practice",
    duration: "1 Year (12 Months)",
    eligibility: "10th or +2 Pass",
    totalFee: "₹20,000",
    summary:
      "Structured foundational training in human anatomy, pathology, microbiology, clinical biochemistry, specimen handling, microscopy, and biosafety.",
    overview:
      "Diagnostic laboratories rely on disciplined, detail-oriented support technicians to handle specimens cleanly, maintain calibrated equipment, and record accurate observations. This 1-year foundation covers core biomedical theory alongside guided lab demonstrations and quality-control documentation.",
    scopeNote:
      "Prepares learners for supervised diagnostic laboratory support roles. Does not grant a licence to independently run a pathology laboratory or sign diagnostic reports.",
    image:
      "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Medical laboratory student working carefully with a microscope and test specimens",
    theoryUnits: [
      {
        number: 1,
        title: "Anatomy",
        topics: [
          "Introduction to human anatomy",
          "Structure and functions of the human body",
          "Skeletal system – bones, joints and muscles",
          "Cardiovascular system – heart and blood vessels",
          "Respiratory system – lungs and breathing mechanism",
          "Digestive system – stomach, liver and intestines",
          "Urinary system – kidneys and urinary bladder",
          "Nervous system – brain, spinal cord and nerves",
          "Endocrine system – glands and hormones",
          "Reproductive system",
        ],
      },
      {
        number: 2,
        title: "Physiology",
        topics: [
          "Introduction to human physiology",
          "Cell structure and cell functions",
          "Blood composition and functions",
          "Formation of red blood cells, white blood cells and platelets",
          "Blood circulation and cardiac cycle",
          "Respiration and gas exchange",
          "Digestion and absorption of nutrients",
          "Kidney function and urine formation",
          "Nervous coordination",
          "Hormonal regulation and body temperature",
        ],
      },
      {
        number: 3,
        title: "Pathology",
        topics: [
          "Introduction to pathology",
          "Causes and mechanisms of diseases",
          "Inflammation and infection",
          "Anaemia and blood disorders",
          "Diabetes mellitus",
          "Hypertension and cardiovascular disorders",
          "Liver and kidney diseases",
          "Common respiratory disorders",
          "Tumours and basic cancer pathology",
          "Laboratory diagnosis and interpretation of basic reports",
        ],
      },
      {
        number: 4,
        title: "Microbiology",
        topics: [
          "Introduction to microbiology",
          "Classification of microorganisms",
          "Bacteria and their characteristics",
          "Viruses and fungal infections",
          "Parasites and protozoa",
          "Bacterial culture and identification",
          "Sterilization and disinfection",
          "Biomedical infection control",
          "Specimen collection and transportation",
          "Laboratory biosafety and precautions",
        ],
      },
      {
        number: 5,
        title: "Clinical Biochemistry",
        topics: [
          "Introduction to clinical biochemistry",
          "Carbohydrates, proteins and fats",
          "Enzymes and their functions",
          "Blood glucose testing",
          "Liver function tests (LFT)",
          "Kidney function tests (KFT)",
          "Lipid profile",
          "Electrolytes and minerals",
          "Acid-base balance",
          "Basic principles of biochemical laboratory investigations",
        ],
      },
    ],
    practicalTable: [
      {
        topic: "Blood Tests",
        detail: "Haemoglobin estimation, blood grouping, CBC principles, and ESR demonstration",
      },
      {
        topic: "Urine Analysis",
        detail: "Physical, chemical, and microscopic examination procedures",
      },
      {
        topic: "Lab Instruments",
        detail: "Microscope, centrifuge, micropipette, incubator, and analyser orientation",
      },
      {
        topic: "Report Making",
        detail: "Recording observations, unit calculations, and structured report formats",
      },
      {
        topic: "Hospital Lab Exposure",
        detail: "Specimen handling, biosafety workflow, and supervised testing practice",
      },
    ],
    additionalSkills: [
      "Proper handwashing and PPE usage",
      "Blood sample collection under supervision",
      "Preparation of blood smears",
      "Basic staining techniques",
      "Quality control and laboratory documentation",
      "Colour-coded biomedical waste segregation",
    ],
    completionOutcomes: [
      "Understand foundational diagnostic laboratory procedures and terminology",
      "Assist safely in specimen collection, labelling, and pre-analytical processing",
      "Perform approved basic laboratory demonstrations under qualified supervision",
      "Maintain clean laboratory records, quality checks, and biosafety compliance",
    ],
    workSettings: [
      "Hospital diagnostic laboratories (support role)",
      "Standalone pathology & collection centres",
      "Primary health centres & nursing homes",
      "Blood bank & specimen processing desks",
    ],
  },
  {
    slug: "physiotherapy",
    code: "IPS-PHT-02",
    index: "02",
    name: "Physiotherapy",
    shortName: "Physiotherapy",
    subtitle: "Rehabilitation Support & Movement Science",
    duration: "1 Year (12 Months)",
    eligibility: "10th or +2 Pass",
    totalFee: "₹20,000",
    summary:
      "Core grounding in musculoskeletal anatomy, exercise therapy, electrotherapy principles, orthopaedic and neurological rehabilitation assistance.",
    overview:
      "Rehabilitation departments and orthopaedic clinics depend on trained assistants who understand safe patient positioning, movement precautions, and therapeutic equipment care. This 1-year curriculum pairs human movement fundamentals with hands-on demonstrations under supervision.",
    scopeNote:
      "Prepares learners to assist qualified physiotherapists in rehabilitation settings. Does not grant a licence for independent clinical diagnosis or autonomous physiotherapy practice.",
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Rehabilitation and physiotherapy training session demonstrating assisted mobility",
    theoryUnits: [
      {
        number: 1,
        title: "Anatomy",
        topics: [
          "Introduction to human anatomy",
          "Anatomical positions, planes and terminology",
          "Structure of bones and joints",
          "Muscular system and muscle functions",
          "Upper limb – shoulder, arm, elbow, wrist and hand",
          "Lower limb – hip, thigh, knee, ankle and foot",
          "Vertebral column and spinal cord",
          "Anatomy of the nervous system",
          "Cardiovascular and respiratory anatomy",
          "Basic anatomy of the human movement system",
        ],
      },
      {
        number: 2,
        title: "Physiology",
        topics: [
          "Introduction to human physiology",
          "Cell physiology and tissue functions",
          "Muscle contraction and relaxation",
          "Nervous system and nerve transmission",
          "Blood circulation and cardiac function",
          "Respiratory physiology",
          "Joint movement and muscle coordination",
          "Exercise physiology",
          "Body balance and posture",
          "Effects of exercise on the human body",
        ],
      },
      {
        number: 3,
        title: "Exercise Therapy",
        topics: [
          "Introduction to therapeutic exercises",
          "Principles and objectives of exercise therapy",
          "Passive and active movements",
          "Range of motion exercises",
          "Stretching exercises",
          "Strengthening exercises",
          "Breathing exercises",
          "Postural correction exercises",
          "Balance and coordination exercises",
          "Walking and gait training",
          "Relaxation techniques",
          "Basic rehabilitation exercise programmes",
        ],
      },
      {
        number: 4,
        title: "Electrotherapy Principles",
        topics: [
          "Introduction to electrotherapy",
          "Principles of electrical stimulation",
          "TENS – basic principles and applications",
          "Interferential therapy (IFT) – introduction",
          "Ultrasound therapy – principles and applications",
          "Shortwave diathermy – introduction",
          "Superficial heat and cold therapy",
          "Electrical stimulation safety",
          "Indications and contraindications",
          "Equipment maintenance and precautions",
        ],
      },
      {
        number: 5,
        title: "Orthopaedic Rehabilitation",
        topics: [
          "Introduction to orthopaedic physiotherapy",
          "Fractures and fracture rehabilitation",
          "Joint injuries and sprains",
          "Arthritis and joint disorders",
          "Back pain and neck pain",
          "Post-operative orthopaedic rehabilitation",
          "Knee and shoulder rehabilitation",
          "Sports injuries and rehabilitation",
          "Mobility and functional training",
          "Prevention of musculoskeletal injuries",
        ],
      },
      {
        number: 6,
        title: "Neurological Rehabilitation",
        topics: [
          "Introduction to neurological physiotherapy",
          "Basic understanding of stroke",
          "Spinal cord injuries",
          "Parkinson's disease",
          "Cerebral palsy – basic introduction",
          "Muscle weakness and paralysis",
          "Balance and coordination disorders",
          "Neurological assessment basics",
          "Mobility and walking rehabilitation",
          "Functional independence training",
        ],
      },
    ],
    practicalTable: [
      {
        topic: "Patient Exercise",
        detail: "Active, passive, and assisted therapeutic movement demonstrations",
      },
      {
        topic: "Machine Therapy",
        detail: "Supervised orientation to TENS, ultrasound, heat/cold packs, and safety checks",
      },
      {
        topic: "Orthopaedic Rehab",
        detail: "Joint mobility assistance, stretching support, and strengthening drills",
      },
      {
        topic: "Neuro Rehab",
        detail: "Balance, coordination, posture correction, and gait-training support",
      },
      {
        topic: "Hospital Training",
        detail: "Safe patient positioning, mobility assistance, and supervised ward rehab",
      },
    ],
    additionalSkills: [
      "Basic patient observation and readiness checks",
      "Measurement of joint range of motion",
      "Basic muscle strength observation",
      "Posture screening assistance",
      "Walking aid and crutch guidance",
      "Safe bed-to-wheelchair patient transfer",
      "Exercise demonstration and session documentation",
    ],
    completionOutcomes: [
      "Understand foundational human movement, posture, and rehabilitation principles",
      "Assist calmly during guided therapeutic exercise programmes",
      "Demonstrate safe equipment handling and contraindication awareness",
      "Support qualified physiotherapists in orthopaedic and neuro-rehab workflows",
    ],
    workSettings: [
      "Hospital physiotherapy departments (assistant role)",
      "Orthopaedic & rehabilitation clinics",
      "Sports injury & mobility support centres",
      "Elderly care & home-rehabilitation support teams",
    ],
  },
  {
    slug: "nursing-gda",
    code: "IPS-GDA-03",
    index: "03",
    name: "Nursing (GDA)",
    shortName: "Nursing (GDA)",
    subtitle: "General Duty Assistant & Patient Care",
    duration: "1 Year (12 Months)",
    eligibility: "10th or +2 Pass",
    totalFee: "₹20,000",
    summary:
      "Practical training in bedside patient care, vital-sign monitoring, infection prevention, first aid response, nutrition support, and ward assistance.",
    overview:
      "General Duty Assistants form the compassionate backbone of hospital wards and care homes, ensuring patient comfort, hygiene, safety, and timely escalation to nursing staff. This 1-year programme builds reliable bedside habits, ethical conduct, and infection-control discipline.",
    scopeNote:
      "A GDA assists qualified nursing and medical professionals. Independent diagnosis, prescribing medicines, invasive procedures, and independent clinical treatment are strictly outside the GDA scope.",
    image:
      "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1200&q=85",
    imageAlt:
      "Healthcare assistant supporting patient comfort and bedside monitoring in a clinic",
    theoryUnits: [
      {
        number: 1,
        title: "Basic Nursing & Ward Foundations",
        topics: [
          "Introduction to healthcare and nursing services",
          "Roles and responsibilities of a General Duty Assistant",
          "Principles of patient care",
          "Hospital departments and their functions",
          "Patient admission and discharge procedures",
          "Patient identification and safety",
          "Medical terminology and basic abbreviations",
          "Professional behaviour and ethics",
          "Communication with patients and healthcare professionals",
          "Basic healthcare documentation",
        ],
      },
      {
        number: 2,
        title: "Patient Care & Hygiene Assistance",
        topics: [
          "Principles of personal hygiene",
          "Bed making and patient positioning",
          "Bathing and grooming assistance",
          "Oral care and hair care",
          "Feeding and nutritional assistance",
          "Mobility and walking assistance",
          "Care of bedridden patients",
          "Prevention of pressure injuries",
          "Care of elderly patients",
          "Emotional and psychological support",
        ],
      },
      {
        number: 3,
        title: "First Aid & Emergency Awareness",
        topics: [
          "Introduction to first aid",
          "Principles of emergency response",
          "Assessment of an emergency situation",
          "Management of minor cuts and wounds",
          "Basic bleeding control",
          "Burns and scalds – first aid",
          "Fractures and sprains – initial care",
          "Fainting and shock – recognition and immediate response",
          "Choking – basic first-aid response",
          "Basic life support and CPR awareness with practical demonstration",
          "Emergency communication and patient transfer",
        ],
      },
      {
        number: 4,
        title: "Hygiene & Infection Control",
        topics: [
          "Importance of personal hygiene",
          "Hand hygiene techniques",
          "Infection prevention and control",
          "Standard precautions in hospitals",
          "Use of gloves, masks and protective equipment",
          "Sterilization and disinfection – basic principles",
          "Biomedical waste management",
          "Cleaning and maintaining patient-care areas",
          "Prevention of hospital-acquired infections",
          "Safe handling of linen and contaminated materials",
        ],
      },
      {
        number: 5,
        title: "Basic Patient Monitoring",
        topics: [
          "Introduction to vital signs",
          "Measurement of body temperature",
          "Measurement of pulse rate",
          "Measurement of respiratory rate",
          "Blood pressure monitoring",
          "Oxygen saturation (SpO₂) monitoring",
          "Recording and reporting vital signs",
          "Recognising abnormal observations",
          "Fluid intake and output monitoring",
          "Reporting emergencies to nursing staff",
        ],
      },
      {
        number: 6,
        title: "Nutrition & Patient Support",
        topics: [
          "Fundamentals of human nutrition",
          "Balanced diet and food groups",
          "Nutritional requirements of patients",
          "Feeding assistance",
          "Hydration and fluid balance",
          "Special dietary needs",
          "Patient comfort and dignity",
          "Psychological support",
          "Communication with patients and families",
          "Palliative and elderly patient care – introduction",
        ],
      },
    ],
    practicalTable: [
      {
        topic: "Ward Duty",
        detail: "Occupied/unoccupied bed making, hygiene support, and ward readiness",
      },
      {
        topic: "Patient Handling",
        detail: "Safe positioning, lifting ergonomics, wheelchair and stretcher transfers",
      },
      {
        topic: "Dressing Support",
        detail: "Basic wound-care assistance and sterile precautions under supervision",
      },
      {
        topic: "Vital Sign Checks",
        detail: "Temperature, pulse, respiration, blood pressure, and SpO₂ observation",
      },
      {
        topic: "Hospital Training",
        detail: "Compassionate patient care, documentation, infection control, and teamwork",
      },
    ],
    additionalSkills: [
      "Step-by-step handwashing demonstration",
      "Preparation of patient beds",
      "Wheelchair and stretcher handling",
      "Assistance with feeding and bathing",
      "Safe patient transportation",
      "Basic emergency response and escalation",
      "Biomedical waste segregation",
      "Maintaining patient privacy and confidentiality",
    ],
    completionOutcomes: [
      "Deliver dignified, safe basic patient-care assistance in ward environments",
      "Accurately measure, record, and escalate vital-sign observations",
      "Practice consistent hand hygiene, PPE use, and biomedical waste protocols",
      "Work reliably alongside nurses and doctors during daily ward routines",
    ],
    workSettings: [
      "Multi-specialty hospitals & nursing homes",
      "ICU / ward general duty support desks",
      "Elderly care & assisted-living residences",
      "Supervised home-care patient support agencies",
    ],
  },
];

export function getCourseBySlug(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}
