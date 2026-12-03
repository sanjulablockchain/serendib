import type { StaticImageData } from "next/image";

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Service = {
  title: string;
  description: string;
};

export type Partner = {
  name: string;
  href: string;
  description: string;
};

export type NavLinkItem = NavItem & {
  numeral: string;
};

export type FooterColumn = {
  title: string;
  links: NavItem[];
};

export type HeroSlide = {
  /** Roman numeral shown on the medallion button for this slide. */
  numeral: string;
  titleStart: string;
  titleHighlight: string;
  titleEnd: string;
  /** Keep the gold phrase and the closing phrase each on one line, so lines break between sentences. */
  keepPhrases?: boolean;
  description: string;
  /** Optional row of brand logos shown under the description. */
  logos?: FamilyBrand[];
  ctas: { label: string; href: string; variant?: "gold" | "dark" }[];
  image: StaticImageData;
  imageAlt: string;
  /** CSS object-position that keeps faces inside the round crop. */
  imagePosition: string;
};

export type Stat = {
  value: string;
  label: string;
  note: string;
};

/** One line of the "Serendib vs a typical IPA" comparison on the home page. */
export type CompareRow = {
  label: string;
  note?: string;
  /** Optional link shown after the note, for example to the full plan list. */
  noteLink?: { label: string; href: string };
  /** What a typical IPA offers instead, kept general and fair. */
  typical: string;
};

/** A sister brand shown in the "One family of care" band. */
export type FamilyBrand = {
  name: string;
  line: string;
  /** Left out until the brand has its real domain. */
  href?: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
};

export type Doctor = {
  name: string;
  credentials: string;
  image: string;
};

export type HealthPlan = {
  name: string;
  logo: string;
  logoAlt: string;
};

export type ComplianceItem = {
  title: string;
  note: string;
  action: string;
  href?: string;
  pending?: boolean;
};

export type NewsPost = {
  title: string;
  excerpt: string;
  tag: string;
  href: string;
  image: StaticImageData;
  imageAlt: string;
};

export type ArticleListItem = {
  term?: string;
  text: string;
};

export type ArticleBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; ordered?: boolean; items: ArticleListItem[] }
  | {
      type: "contact";
      title: string;
      lines: { label: string; value: string; href?: string }[];
    };

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  image: StaticImageData;
  imageAlt: string;
  body: ArticleBlock[];
};

export type DoctorArea = {
  id: string;
  name: string;
};

export type Provider = {
  id: string;
  name: string;
  credentials: string;
  areas: string[];
  bookingUrl: string;
  bio: string;
  image: string | null;
};

export type ContactChannel = {
  id: string;
  label: string;
  value: string;
  glyph: string;
  href?: string;
};

export type OfficeLocation = {
  id: string;
  name: string;
  street: string;
  city: string;
  region: string;
  postalCode: string;
  lat: number;
  lng: number;
  zoom: number;
  directionsHref: string;
};

export type ContactInput = { name: string; email: string; message: string };

export type ContactFieldErrors = Partial<Record<keyof ContactInput, string>>;

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  items?: { term?: string; text: string }[];
  /** Paragraphs shown after the list. */
  closing?: string[];
};

export type LegalDocument = {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
};

export type GuidelineDocument = {
  title: string;
  year: string;
  description: string;
  href: string;
};

export type ResourceLink = {
  title: string;
  /** Short format label shown on the card, such as "PDF" or "WEBSITE". */
  tag: string;
  description: string;
  href: string;
  cta: string;
};

export type ResourceGroup = {
  eyebrow: string;
  title: string;
  note?: string;
  items: ResourceLink[];
};

export type ContactFormState =
  | { status: "idle" }
  | { status: "error"; message: string; errors: ContactFieldErrors; values: ContactInput }
  | { status: "sent"; name: string; email: string };
