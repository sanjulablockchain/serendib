import clinicVisitImage from "../../public/images/affiliated-clinic.webp";
import afterHoursImage from "../../public/images/after-hours-pediatrician.webp";
import heroImage from "../../public/images/hero-family.webp";
import familyParkImage from "../../public/images/news/member-offer.webp";
import partnersImage from "../../public/images/partners.webp";
import homeCareImage from "../../public/images/who-intro-care.webp";
import { articles } from "@/content/blog";
import { reportingFormHref } from "@/content/compliance";
import { network, site } from "@/content/site";
import type {
  ComplianceItem,
  Doctor,
  CompareRow,
  FamilyBrand,
  HealthPlan,
  HeroSlide,
  NewsPost,
  Stat,
} from "@/types";

export const hero = {
  eyebrow: "WELCOME TO SERENDIB HEALTHWAYS HMO / IPA",
  label: "Why choose Serendib",
  previous: "Previous slide",
  next: "Next slide",
  goTo: "Go to slide",
  of: "of",
};

export const familyOfCare = {
  eyebrow: "ONE FAMILY OF CARE",
  title: "Everything your child needs, under one group.",
};

export const familyBrands: FamilyBrand[] = [
  {
    name: "Kids & Teens Medical Group",
    line: `${network.clinics} pediatric clinics with same-day visits, seven days a week.`,
    href: "https://www.ktdoctor.com/",
    logo: "/images/partners/kids-and-teens.webp",
    logoWidth: 1250,
    logoHeight: 919,
  },
  {
    name: "Afterhours Pediatric Urgent Care",
    line: "Pediatric urgent care on weeknights and weekends, so you can skip the ER.",
    href: "https://pediatricafterhour.com/",
    logo: "/images/partners/afterhours-pediatric.webp",
    logoWidth: 625,
    logoHeight: 675,
  },
  {
    name: "St. Gianna Medical Group",
    line: "Family care for parents too, in Santa Monica, Hollywood and La Mirada.",
    href: "https://sgmdoctor.com/",
    logo: "/images/partners/st-gianna.webp",
    logoWidth: 316,
    logoHeight: 180,
  },
  {
    name: "LAIPT",
    line: "Los Angeles Intensive Pediatric Therapy: speech and occupational therapy in West LA and online.",
    logo: "/images/partners/laipt.webp",
    logoWidth: 180,
    logoHeight: 180,
  },
];

export const heroSlides: HeroSlide[] = [
  {
    numeral: "I",
    titleStart: "One IPA. ",
    titleHighlight: "Every clinic.",
    titleEnd: " Any doctor.",
    keepPhrases: true,
    description: `Most IPAs tie your child to one doctor's office. With Serendib, your child can be seen at any of our ${network.clinics} Kids & Teens clinics.`,
    ctas: [
      { label: "MAKE THE SWITCH", href: site.contact.transferBookingHref },
      { label: "FIND A CLINIC NEAR YOU", href: "#clinics", variant: "dark" },
    ],
    image: heroImage,
    imageAlt: "Mother and two children checking in at a pediatric clinic front desk",
    imagePosition: "62% 50%",
  },
  {
    numeral: "II",
    titleStart: "",
    titleHighlight: "Seen today.",
    titleEnd: "",
    description:
      "Same-day sick and well visits, after-hours urgent care on weeknights and weekends, and telehealth 7 days a week.",
    ctas: [{ label: "FIND A CLINIC", href: "#clinics" }],
    image: clinicVisitImage,
    imageAlt: "Pediatrician examining a smiling young girl in a colorful exam room",
    imagePosition: "55% 50%",
  },
  {
    numeral: "III",
    titleStart: "",
    titleHighlight: "All major plans",
    titleEnd: " accepted.",
    description: "Medi-Cal, L.A. Care, Health Net, Molina, Blue Shield and Anthem Blue Cross.",
    ctas: [{ label: "CHECK YOUR PLAN", href: "#plans" }],
    image: familyParkImage,
    imageAlt: "Mother laughing with her two young children on a picnic blanket in a park",
    imagePosition: "55% 50%",
  },
  {
    numeral: "IV",
    titleStart: "Switch in 3 steps. ",
    titleHighlight: "We do the paperwork.",
    titleEnd: "",
    description:
      "Your child keeps the same doctors and clinics, even when your health plan changes.",
    ctas: [{ label: "BEGIN THE SWITCH", href: site.contact.transferBookingHref }],
    image: homeCareImage,
    imageAlt: "Nurse with a stethoscope caring for a young girl resting on a couch",
    imagePosition: "45% 50%",
  },
  {
    numeral: "V",
    titleStart: "",
    titleHighlight: "Pediatric urgent care,",
    titleEnd: " in our own network.",
    description: "After-hours care for kids, so you don't have to wait in a crowded ER.",
    ctas: [{ label: "AFTER-HOURS CARE", href: "#after-hours" }],
    image: afterHoursImage,
    imageAlt: "Smiling pediatrician greeting a baby held by their mother during a visit",
    imagePosition: "40% 50%",
  },
  {
    numeral: "VI",
    titleStart: "Trusted by ",
    titleHighlight: "LA families.",
    titleEnd: "",
    description: `Featured by L.A. Care Health Plan on KTLA. ${network.clinics} clinics and ${network.doctors} doctors, led by Medical Director Dr. Janesri De Silva, MD, FAAP.`,
    ctas: [{ label: "MEET OUR DOCTORS", href: "#doctors" }],
    image: partnersImage,
    imageAlt: "Smiling girl making a heart shape with her hands",
    imagePosition: "40% 50%",
  },
  {
    numeral: "VII",
    titleStart: "One family ",
    titleHighlight: "of care.",
    titleEnd: "",
    description:
      "Kids & Teens, Afterhours, St. Gianna and LAIPT, all working together for your child.",
    logos: familyBrands,
    ctas: [{ label: "MEET THE FAMILY", href: "#family" }],
    image: heroImage,
    imageAlt: "Mother and two children checking in at a pediatric clinic front desk",
    imagePosition: "70% 50%",
  },
];

export const marqueeItems = [
  "OPEN SEVEN DAYS A WEEK",
  "PEDIATRIC URGENT CARE",
  "AFTER-HOURS SERVICES",
  "TELEHEALTH 7 DAYS A WEEK",
  "SAME-DAY SICK & WELL VISITS",
  "IMMEDIATE TRANSFER TO OUR NETWORK",
];

export const stats: Stat[] = [
  {
    value: String(network.clinics),
    label: "COMMUNITY CLINICS",
    note: "Visit any of them, records sync instantly",
  },
  {
    value: String(network.doctors),
    label: "PEDIATRIC DOCTORS",
    note: "Board certified, 10+ years experience",
  },
  {
    value: "7 / 7",
    label: "DAYS A WEEK",
    note: "Same-day appointments & telehealth",
  },
];

export const whyCompare = {
  eyebrow: "WHY SERENDIB HEALTHWAYS",
  title: "Not a typical IPA.",
  description:
    "Most IPAs are networks of independent doctors, each running their own separate office. Serendib is backed by one pediatric medical group, Kids & Teens, so every clinic, doctor and after-hours service works together for your child.",
  caption: "What your child gets with Serendib Healthways compared with a typical IPA",
  columns: { feature: "WHAT YOUR CHILD GETS", serendib: "SERENDIB", typical: "TYPICAL IPA" },
  yes: "Included",
};

export const whyCompareRows: CompareRow[] = [
  {
    label: `See any doctor at any of our ${network.clinics} clinics`,
    note: "Visit any location and your child's records sync to it.",
    typical: "One office",
  },
  {
    label: "One chart across every clinic",
    note: "Your child's history goes wherever they are seen.",
    typical: "Separate records",
  },
  {
    label: "Same-day sick and well visits",
    note: "Open seven days a week, with telehealth visits too.",
    typical: "Varies",
  },
  {
    label: "Pediatric urgent care after hours",
    note: "In our own network, with fewer patients than an emergency room.",
    typical: "The ER",
  },
  {
    label: "Every major plan, Medi-Cal included",
    noteLink: { label: "See every plan we accept", href: "#plans" },
    typical: "Varies",
  },
  {
    label: "Your doctors stay when your plan changes",
    note: "Switching insurance shouldn't mean starting over with a new pediatrician.",
    typical: "Start over",
  },
  {
    label: "Referrals reviewed by our own Pediatric Medical Directors",
    note: "Doctors who know your child, with standing and extended referrals.",
    typical: "Insurance first",
  },
  {
    label: "We do the switch for you",
    note: "Immediate transfer and every form handled, by phone, text or Messenger in English and Spanish.",
    typical: "You do the paperwork",
  },
];

export const afterHours = {
  eyebrow: "PEDIATRIC AFTER-HOURS CARE",
  title: "Pediatric urgent care, even after hours.",
  description:
    "Our after-hours services are staffed by board-certified pediatricians. With fewer patients than an emergency room, your child gets professional, compassionate care without unnecessary exposure to germs.",
  cta: { label: "VISIT AFTERHOURS PEDIATRIC CLINIC", href: "https://pediatricafterhour.com/" },
  image: afterHoursImage,
  imageAlt: "Smiling pediatrician greeting a baby held by their mother during a visit",
};

export const doctorsSection = {
  eyebrow: "OUR DOCTORS",
  title: "Pediatricians from Los Angeles' most reputable hospitals.",
  viewAll: { label: "FIND A DOCTOR ▸", href: "/our-doctors" },
  areasTitle: "FIND A DOCTOR IN YOUR AREA",
  areasNote: "Visit any clinic and your records sync to it immediately.",
};

export const medicalDirector = {
  badge: "MEDICAL DIRECTOR",
  name: "Janesri De Silva",
  credentials: "MD, FAAP · Board Certified",
  bio: "Referrals are reviewed by our own Pediatric Medical Directors who personally know your child.",
  image: "/images/doctors/janesri-de-silva.webp",
};

export const doctors: Doctor[] = [
  {
    name: "Martin Fineberg",
    credentials: "MD, FAAP",
    image: "/images/doctors/martin-fineberg.webp",
  },
  {
    name: "Barbara Rodriguez",
    credentials: "MD, FAAP",
    image: "/images/doctors/barbara-rodriguez.webp",
  },
  { name: "Padma Bala", credentials: "MD, FAAP", image: "/images/doctors/padma-bala.webp" },
  { name: "Sylvia Lam", credentials: "MD, FAAP", image: "/images/doctors/sylvia-lam.webp" },
  { name: "Faiza Iram", credentials: "MD, FAAP", image: "/images/doctors/faiza-iram.webp" },
  { name: "Brian Bhatt", credentials: "MD, FAAP", image: "/images/doctors/brian-bhatt.webp" },
];

const areaEntries: [string, string][] = [
  ["Agoura Hills", "agoura"],
  ["Arcadia", "arcadia"],
  ["Beverly Hills", "beverly"],
  ["Canyon Country", "canyon"],
  ["Culver City", "culver"],
  ["Downey", "downey"],
  ["Glendale", "glendale"],
  ["Hollywood", "hollywood"],
  ["La Cañada", "lacanada"],
  ["Mission Hills", "mission"],
  ["Northridge", "northridge"],
  ["Pico Rivera", "pico"],
  ["Pasadena", "pasadena"],
  ["Tarzana", "tarzana"],
  ["San Fernando", "sanfernando"],
  ["Santa Monica", "santamonica"],
  ["Torrance", "torrance"],
  ["Valencia", "valencia"],
  ["Van Nuys", "van"],
  ["West Hills", "west"],
  ["Whittier", "whittier"],
];

export const areas = areaEntries.map(([name, id]) => ({ name, href: `/our-doctors#${id}` }));

export const partnersSection = {
  eyebrow: "OUR PARTNERS",
  title: `Backed by a pediatric medical group with ${network.clinics} clinics.`,
  description:
    "Our partnership with Kids & Teens Medical Group gives members well-child check-ups, immunizations, and treatment for acute and chronic illness, preventive care to urgent care, all in one network.",
  image: partnersImage,
  imageAlt: "Patient showing a heart with her hands",
  plansTitle: "HEALTH PLANS WE ACCEPT",
};

export const healthPlans: HealthPlan[] = [
  {
    name: "Blue Shield of California",
    logo: "/images/plans/blueshield.png",
    logoAlt: "Blue Shield of California logo",
  },
  { name: "Health Net", logo: "/images/plans/healthnet.png", logoAlt: "Health Net logo" },
  { name: "L.A. Care", logo: "/images/plans/lacare.png", logoAlt: "L.A. Care logo" },
  {
    name: "Molina Healthcare",
    logo: "/images/plans/molina.png",
    logoAlt: "Molina Healthcare logo",
  },
  {
    name: "Anthem Blue Cross",
    logo: "/images/plans/anthem.png",
    logoAlt: "Anthem Blue Cross logo",
  },
  { name: "Medi-Cal", logo: "/images/plans/medical.png", logoAlt: "Medi-Cal logo" },
];

export const compliance = {
  eyebrow: "COMPLIANCE",
  title: "What we say is what we do.",
  description:
    "We are firmly committed to strong moral principles. Our compliance programs, trainings and reporting tools are open to members, providers and staff.",
  cta: { label: "GUIDELINES & PROCEDURES", href: "/guidelines-and-procedures" },
};

export const complianceItems: ComplianceItem[] = [
  {
    title: "Compliance Concern Reporting",
    note: "Report a concern confidentially using our online form.",
    action: "REPORT",
    href: reportingFormHref,
  },
  // Hidden until these are ready. Restore them when the training goes live.
  // {
  //   title: "Annual Provider Compliance Training",
  //   note: "Required yearly training for all network providers.",
  //   action: "COMING SOON",
  //   pending: true,
  // },
  // {
  //   title: "Compliance Training Attestation",
  //   note: "Confirm completion of your annual compliance training.",
  //   action: "COMING SOON",
  //   pending: true,
  // },
  {
    title: "Compliance Program",
    note: "COMP 01 · Our commitment to ethical, lawful operations.",
    action: "VIEW PDF",
    href: "/documents/comp-01-compliance-program-v1.pdf",
  },
  {
    title: "HIPAA Program",
    note: "COMP 03 · How we protect member health information.",
    action: "VIEW PDF",
    href: "/documents/comp-03-hipaa-program-v1.pdf",
  },
  {
    title: "Fraud, Waste & Abuse Program",
    note: "COMP 04 · Preventing, detecting and reporting FWA.",
    action: "VIEW PDF",
    href: "/documents/comp-04-fraud-waste-abuse-program-v1.pdf",
  },
  {
    title: "Non-Discrimination",
    note: "COMP 33 · Equal access to care for every member.",
    action: "VIEW PDF",
    href: "/documents/comp-33-non-discrimination-v1.pdf",
  },
];

export const news = {
  eyebrow: "NEWS & ARTICLES",
  title: "From Serendib Healthways",
  viewAll: { label: "VIEW ALL ARTICLES ▸", href: "/blog" },
  readMore: "READ MORE ▸",
};

export const newsPosts: NewsPost[] = articles.map(
  ({ slug, title, excerpt, tag, image, imageAlt }) => ({
    title,
    excerpt,
    tag,
    href: `/blog/${slug}`,
    image,
    imageAlt,
  }),
);

export const switching = {
  title: "SWITCHING TO SERENDIB HEALTHWAYS",
  badge: "100% HASSLE-FREE",
  intro:
    "We've made switching to our HMO/IPA easy and efficient. We can do an immediate transfer to our own network, and we take care of all the paperwork.",
  steps: [
    { numeral: "I.", text: "Get in touch by phone, text or Messenger." },
    { numeral: "II.", text: "We complete every form on your behalf." },
    { numeral: "III.", text: `Your child is seen at any of our ${network.clinics} clinics.` },
  ],
  notice: 'By selecting "Begin the Switch", you let our team handle every form for you.',
  actions: [
    { label: "CALL US · (626) 655-4041", href: "tel:+16266554041" },
    { label: "TEXT US · ENGLISH / ESPAÑOL · 818-649-3898", href: "sms:+18186493898" },
    { label: "MESSENGER CHAT · EN / ES", href: "https://m.me/serendibhealthways" },
  ],
  cta: {
    label: "BEGIN THE SWITCH",
    href: site.contact.transferBookingHref,
  },
};

export const footerActions = {
  call: "Call us",
  text: "Text us",
  top: "Back to top",
};

export const transferTeaser = {
  eyebrow: "STUCK WITH AN IPA THAT TIES YOU TO ONE OFFICE?",
  title: "Belong to another HMO IPA?",
  description: "We can help you do an immediate transfer to our own network.",
  steps: [
    { id: "research", label: "Research Plans" },
    { id: "enroll", label: "Enroll With Us" },
    { id: "benefits", label: "Receive Benefits" },
  ],
  cta: { label: "BOOK A CALL WITH OUR TRANSFER TEAM", href: site.contact.transferBookingHref },
  more: { label: "HOW SWITCHING WORKS", href: "#switch" },
};
