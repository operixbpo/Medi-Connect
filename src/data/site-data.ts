export type HelpOptionValue =
  | "appointment"
  | "second-opinion"
  | "treatment"
  | "checkup"
  | "visa"
  | "stay"
  | "not-sure";

export type HospitalSlug = "sunway" | "gleneagles" | "pantai" | "prince-court";

export type HospitalRecord = {
  slug: HospitalSlug;
  route: `/${HospitalSlug}`;
  name: string;
  shortName: string;
  monogram: string;
  city: "Sunway City" | "Kuala Lumpur";
  area: string;
  tone: "teal" | "slate" | "sand" | "sage";
  summary: string;
  overview: string;
  officialUrl: string;
  checkedDate: string;
  careAreas: string[];
  tag: string;
};

export type JourneyStage = {
  id: string;
  step: string;
  label: string;
  location: string;
  title: string;
  summary: string;
  image: string;
  alt: string;
  caption: string;
  tasks: string[];
  tone: "departure" | "arrival" | "stay" | "return";
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type ServiceItem = {
  id: string;
  category: string;
  title: string;
  description: string;
  confirmationNote: string;
};

export type CostBucket = {
  id: string;
  title: string;
  whoIssues: string;
  summary: string;
  points: string[];
};

export const SITE_META = {
  name: "MediConnect Malaysia",
  description:
    "Explore medical care in Malaysia with appointment, travel and stay coordination from Bangladesh. MediConnect design preview.",
};

export const HELP_OPTIONS: {
  value: HelpOptionValue;
  label: string;
  shortDesc: string;
  featuredOnHome?: boolean;
}[] = [
  {
    value: "appointment",
    label: "Hospital appointment",
    shortDesc: "Coordinate a specialist consultation",
    featuredOnHome: true,
  },
  {
    value: "second-opinion",
    label: "Second opinion",
    shortDesc: "Share reports for specialist review",
    featuredOnHome: true,
  },
  {
    value: "treatment",
    label: "Treatment planning",
    shortDesc: "Request estimates and stay logistics",
    featuredOnHome: true,
  },
  {
    value: "checkup",
    label: "Health check-up",
    shortDesc: "Explore hospital screening packages",
    featuredOnHome: true,
  },
  {
    value: "visa",
    label: "Visa and travel support",
    shortDesc: "Prepare medical travel documents",
  },
  {
    value: "stay",
    label: "Accommodation",
    shortDesc: "Arrange nearby family lodging",
  },
  {
    value: "not-sure",
    label: "Not sure where to start",
    shortDesc: "Talk through your options first",
    featuredOnHome: true,
  },
];

export const HOSPITALS: HospitalRecord[] = [
  {
    slug: "sunway",
    route: "/sunway",
    name: "Sunway Medical Centre",
    shortName: "Sunway Medical",
    monogram: "SM",
    city: "Sunway City",
    area: "Selangor, Malaysia",
    tone: "teal",
    tag: "International patient planning",
    summary:
      "A medical campus in Sunway City with dedicated information for international patients, care coordinators and visit planning.",
    overview:
      "Sunway's international patient website provides information on care coordination, rooms, payment arrangements and getting to the hospital.",
    officialUrl: "https://www.sunwaymedicalinternational.com/en/about-us",
    checkedDate: "16 November 2026",
    careAreas: [
      "Specialist enquiries",
      "Health screening",
      "Medical technology",
    ],
  },
  {
    slug: "gleneagles",
    route: "/gleneagles",
    name: "Gleneagles Hospital Kuala Lumpur",
    shortName: "Gleneagles KL",
    monogram: "GL",
    city: "Kuala Lumpur",
    area: "Jalan Ampang, Kuala Lumpur",
    tone: "sage",
    tag: "Specialist care in Kuala Lumpur",
    summary:
      "A hospital on Jalan Ampang with medical specialties, health screening and resources for patients visiting from overseas.",
    overview:
      "The hospital provides appointment requests, doctor information, international patient guidance and visit-planning resources.",
    officialUrl: "https://gleneagles.com.my/kuala-lumpur",
    checkedDate: "16 November 2026",
    careAreas: ["Cardiology", "Oncology", "Health screening"],
  },
  {
    slug: "pantai",
    route: "/pantai",
    name: "Pantai Hospital Kuala Lumpur",
    shortName: "Pantai KL",
    monogram: "PK",
    city: "Kuala Lumpur",
    area: "Bangsar, Kuala Lumpur",
    tone: "sand",
    tag: "Medical and surgical specialties",
    summary:
      "Explore Pantai's specialist services, cancer care information and health screening options in Kuala Lumpur.",
    overview:
      "The hospital's official website includes specialist information, screening packages and an international patient enquiry route.",
    officialUrl: "https://www.pantai.com.my/kuala-lumpur",
    checkedDate: "16 November 2026",
    careAreas: ["Cancer care", "Health screening", "Surgical enquiries"],
  },
  {
    slug: "prince-court",
    route: "/prince-court",
    name: "Prince Court Medical Centre",
    shortName: "Prince Court",
    monogram: "PC",
    city: "Kuala Lumpur",
    area: "Jalan Kia Peng, Kuala Lumpur",
    tone: "slate",
    tag: "International patient support",
    summary:
      "Explore hospital services and the Premier Lounge, which supports international visitors with appointment and concierge enquiries.",
    overview:
      "The Premier Lounge lists appointment management and concierge services, with interpreters available on request. Confirm arrangements for your visit.",
    officialUrl: "https://princecourt.com/international-premiere-lounge",
    checkedDate: "16 November 2026",
    careAreas: [
      "Specialist enquiries",
      "Health screening",
      "International support",
    ],
  },
];

export function getHospitalBySlug(slug: HospitalSlug): HospitalRecord {
  const found = HOSPITALS.find((h) => h.slug === slug);
  if (!found) {
    throw new Error(`Unknown hospital slug: ${slug}`);
  }
  return found;
}

export const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "before-travel",
    step: "1",
    label: "Before travel",
    location: "Dhaka or Chattogram",
    title: "A little clarity. A calmer departure.",
    summary:
      "Begin with a conversation in Bangladesh. We help coordinate hospital enquiries, appointment requests and estimates before you book flights.",
    image: "/assets/care.webp",
    alt: "Illustrative care coordination conversation with a patient and family",
    caption: "Illustrative coordination scene",
    tasks: [
      "Hospital enquiry and report coordination",
      "Appointment and hospital-issued estimate requests",
      "Visa document preparation support",
    ],
    tone: "departure",
  },
  {
    id: "arrival",
    step: "2",
    label: "Arrival",
    location: "KLIA, Kuala Lumpur",
    title: "A welcome before the next step.",
    summary:
      "Agree your arrival arrangements before you travel, so you and your family know who to contact and where you are going as soon as you land.",
    image: "/assets/arrival.webp",
    alt: "Illustrative airport arrival and patient transfer welcome",
    caption: "Illustrative arrival scene",
    tasks: [
      "Airport pickup arrangements confirmed in advance",
      "Agreed destination and local transfer",
      "Family, luggage and mobility needs considered",
    ],
    tone: "arrival",
  },
  {
    id: "during-stay",
    step: "3",
    label: "During your stay",
    location: "Hospital & nearby stay",
    title: "Care for you. Comfort for your family.",
    summary:
      "The everyday details matter while you focus on recovery. We help coordinate agreed practical support while the hospital looks after your care.",
    image: "/assets/stay.webp",
    alt: "Illustrative nearby family accommodation in Kuala Lumpur",
    caption: "Illustrative accommodation scene",
    tasks: [
      "Accommodation enquiries near your hospital",
      "Appointment timing and local transport logistics",
      "Practical day-to-day arrangements for accompanying family",
    ],
    tone: "stay",
  },
  {
    id: "back-home",
    step: "4",
    label: "Back home",
    location: "Return to Bangladesh",
    title: "Home again. Still connected.",
    summary:
      "Follow your treating team's medical advice at home. When needed, we help coordinate further hospital enquiries and follow-up appointments.",
    image: "/assets/recovery.webp",
    alt: "Illustrative patient resting comfortably with family",
    caption: "Illustrative family recovery scene",
    tasks: [
      "Follow-up appointment coordination with the hospital",
      "Further hospital enquiries when questions come up",
      "Support with planning a return visit if advised",
    ],
    tone: "return",
  },
];

export const CARE_GALLERY = [
  {
    id: "personal-attention",
    title: "Someone who takes the time.",
    detail: "Calm consultation and nursing attention tailored to international visitors.",
    image: "/assets/clinical.webp",
    alt: "Illustrative nurse speaking calmly with a patient",
    caption: "Illustrative care scene",
  },
  {
    id: "modern-facilities",
    title: "A clearer picture of your care.",
    detail: "Modern diagnostic environments supported by specialist teams.",
    image: "/assets/technology.webp",
    alt: "Illustrative modern medical diagnostic suite",
    caption: "Illustrative diagnostic scene",
  },
  {
    id: "family-comfort",
    title: "Room for reassurance.",
    detail: "Spaces and stays planned with accompanying family members in mind.",
    image: "/assets/recovery.webp",
    alt: "Illustrative patient resting with a family member",
    caption: "Illustrative family scene",
  },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "appointments",
    category: "Hospital appointments",
    title: "A clearer way to begin.",
    description:
      "Tell us the hospital or care area you are considering. We help coordinate the appointment request and gather the information the hospital asks for.",
    confirmationNote: "The hospital confirms the specialist and appointment.",
  },
  {
    id: "estimates",
    category: "Treatment and estimates",
    title: "Make room for a plan.",
    description:
      "We help coordinate report sharing, treatment enquiries and hospital-issued estimates, including enquiries about planned procedures or surgery.",
    confirmationNote:
      "Clinical recommendations and admission decisions come from the hospital.",
  },
  {
    id: "visa",
    category: "Visa assistance",
    title: "Prepare the paperwork.",
    description:
      "We help you understand the documents requested for medical travel and coordinate supporting hospital letters where applicable.",
    confirmationNote: "The relevant authority decides all visa applications.",
  },
  {
    id: "transport",
    category: "Airport and local transport",
    title: "A considered arrival.",
    description:
      "Discuss airport pickup, luggage, accompanying relatives and any wheelchair or mobility needs before you leave Bangladesh.",
    confirmationNote:
      "Transport, availability and charges are agreed for your specific visit.",
  },
  {
    id: "accommodation",
    category: "Accommodation and family",
    title: "Space to feel settled.",
    description:
      "We help coordinate accommodation enquiries around your chosen hospital, family size, kitchen needs and everyday comfort.",
    confirmationNote:
      "Room availability, facilities and prices are confirmed individually for your dates.",
  },
  {
    id: "followup",
    category: "Follow-up coordination",
    title: "Stay connected after your visit.",
    description:
      "After you return to Bangladesh, we can help coordinate further hospital enquiries and recommended follow-up appointments.",
    confirmationNote:
      "Follow-up instructions and clinical advice always come from your treating team.",
  },
];

export const COST_BUCKETS: CostBucket[] = [
  {
    id: "hospital-care",
    title: "Hospital care",
    whoIssues: "Issued by the hospital",
    summary:
      "An estimate issued by the hospital is the starting point, not a guaranteed final bill.",
    points: [
      "Ask about consultations, tests, procedures and room charges.",
      "Check exclusions, currency and the estimate issue date.",
      "Understand what could change after clinical assessment.",
    ],
  },
  {
    id: "travel-stay",
    title: "Travel and stay",
    whoIssues: "Airlines, properties & transport",
    summary:
      "Plan for the whole visit, including the family member travelling with you.",
    points: [
      "Return flights and visa-related expenses.",
      "Nearby accommodation, airport transfer and local transport.",
      "Buffer for extra nights or changes to your clinical itinerary.",
    ],
  },
  {
    id: "coordination",
    title: "MediConnect coordination",
    whoIssues: "Clarified upfront before confirming",
    summary:
      "Know exactly what support is included before agreeing to any arrangement.",
    points: [
      "Plain-language description of the services being arranged.",
      "Any applicable coordination fee and the exact payment recipient.",
      "Cancellation or date-change terms for each arrangement.",
    ],
  },
];

export const OFFICES = [
  {
    city: "Banani, Dhaka",
    region: "Dhaka",
    note: "A starting point for hospital and travel enquiries.",
  },
  {
    city: "Kalabagan, Dhaka",
    region: "Dhaka",
    note: "Visits and support by prior arrangement.",
  },
  {
    city: "Chattogram",
    region: "Chattogram",
    note: "Planning support closer to home.",
  },
] as const;

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Does MediConnect provide medical advice or book my treatment?",
    answer:
      "No. MediConnect coordinates enquiries, appointment requests and practical travel arrangements. Clinical assessments, treatment plans and appointment confirmations always come directly from the hospital.",
  },
  {
    question: "Do I need to upload medical reports on this website?",
    answer:
      "No. Do not share medical reports in the initial enquiry form. If a hospital requests reports for review, a coordinator explains the separate consent-based sharing process.",
  },
  {
    question: "Can my family travel and stay with me?",
    answer:
      "Yes. Tell us who is accompanying you so accommodation, airport pickup and local transport options can be planned around your family from the start.",
  },
  {
    question: "Are the listed hospitals official MediConnect partners?",
    answer:
      "Hospital profiles in this preview are provided for exploration based on official hospital information. Listings do not imply a confirmed partnership or exclusive representation.",
  },
];

export const JOURNEY_CHECKLIST = [
  "Hospital appointment confirmed",
  "Requested reports prepared",
  "Estimate and payment arrangements understood",
  "Visa and entry requirements checked",
  "Stay and arrival transfer agreed",
  "Coordinator contact details saved",
] as const;

export const JOURNEY_FAQS: FaqItem[] = [
  {
    question: "When should I book flights?",
    answer:
      "Coordinate travel after the hospital arrangements and entry requirements are confirmed. Ask the clinical team about fitness to travel when needed.",
  },
  {
    question: "Can someone travel with me?",
    answer:
      "Tell the coordinator who is accompanying you so accommodation and transport can be planned around your family.",
  },
  {
    question: "What happens if the treatment plan changes?",
    answer:
      "Ask the hospital for an updated explanation, estimate and timeline. We can help coordinate changes to agreed practical arrangements.",
  },
  {
    question: "What happens after I return?",
    answer:
      "Follow the treating team's instructions and confirm the follow-up appointments they recommend. We can help coordinate those enquiries.",
  },
];

export const WHY_MALAYSIA_CONSIDERATIONS = [
  {
    title: "Explore specialist care",
    description:
      "Review hospital departments and ask which specialist should assess your reports before making travel plans.",
  },
  {
    title: "Plan for your family",
    description:
      "Discuss nearby accommodation, accompanying family members and the practical support you need day to day.",
  },
  {
    title: "Ask about familiar comforts",
    description:
      "Check halal food choices, prayer facilities and language assistance with your chosen hospital and accommodation.",
  },
  {
    title: "Understand the whole visit",
    description:
      "Clarify the appointment, hospital estimate, expected length of stay and follow-up plan before confirming flights.",
  },
] as const;

export const WHY_MALAYSIA_FAQS: FaqItem[] = [
  {
    question: "Will language assistance be available?",
    answer:
      "Ask the hospital which languages it supports and whether an interpreter needs to be arranged in advance.",
  },
  {
    question: "Can I stay near my hospital?",
    answer:
      "Discuss your preferred room type, family needs, accessibility and transport. Availability and rates are confirmed for your dates.",
  },
  {
    question: "Is Malaysia the right option for every patient?",
    answer:
      "The choice depends on the medical assessment, hospital suitability, budget and practical circumstances. Discuss your options with the treating team.",
  },
  {
    question: "How can MediConnect help before I choose?",
    answer:
      "We coordinate hospital enquiries and help clarify appointments, estimates and travel arrangements. Clinical decisions remain with the hospital.",
  },
];

export const HOSPITAL_PROFILE_FAQS: FaqItem[] = [
  {
    question: "How do I request an appointment?",
    answer:
      "Begin with an enquiry. We coordinate the request; the hospital confirms the specialist, appointment and any reports it needs.",
  },
  {
    question: "Will I know my treatment costs in advance?",
    answer:
      "You can request a hospital estimate. The final cost may change after assessment or changes in care. Clarify what is included and who receives payment.",
  },
  {
    question: "Can my family stay nearby?",
    answer:
      "Tell us who is accompanying you and your accommodation needs. Property options, rates and transport are confirmed individually.",
  },
  {
    question: "Is MediConnect an official representative of this hospital?",
    answer:
      "This preview presents hospital information for exploration. It does not claim a confirmed hospital partnership or exclusive representation.",
  },
];
