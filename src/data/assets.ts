// Centralized media manifest — swap these URLs with real campus photography once available.
export const SITE_ASSETS = {
  logo: {
    src: "/images/ips-logo.png",
    webp: "/images/ips-logo.webp",
    alt: "Institute of Paramedical Science emblem",
    width: 512,
    height: 512,
  },
  heroImage: {
    src: "/images/hero-campus.jpg",
    alt: "Faculty instructor guiding paramedical students with a microscope and anatomical model in a sunlit laboratory",
    caption: "Foundational healthcare training · Baramunda, Bhubaneswar",
  },
  campusImage: {
    src: "/images/campus-ward.jpg",
    alt: "Sunlit paramedical institute corridor opening into a clean teaching ward with training beds and diagnostic carts",
    caption: "Preparing learners for disciplined, patient-first hospital and laboratory environments.",
  },
} as const;
