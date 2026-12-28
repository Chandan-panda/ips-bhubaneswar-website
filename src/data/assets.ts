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
    src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1600&q=85",
    alt: "Healthcare education and clinical skills preparation",
    caption: "Foundational healthcare training · Baramunda, Bhubaneswar",
  },
  campusImage: {
    src: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1400&q=85",
    alt: "Modern clinical environment representing hospital ward standards",
    caption: "Preparing learners for disciplined, patient-first hospital and laboratory environments.",
  },
} as const;
