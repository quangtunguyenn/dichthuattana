import type { OfficeKey } from "./site";

export const serviceKeys = ["korea", "china", "translation", "urgent", "other"] as const;
export type ServiceKey = (typeof serviceKeys)[number];

export type IconName =
  | "plane"
  | "briefcase"
  | "users"
  | "heart"
  | "calendar"
  | "zap"
  | "languages"
  | "stamp"
  | "file-check"
  | "wallet"
  | "shield"
  | "clock"
  | "award"
  | "building";

export type Locale = "vi" | "en";

export interface Dictionary {
  locale: Locale;
  meta: { title: string; description: string };
  topbar: { services: string; offices: string; hotline: string };
  nav: {
    items: { href: string; label: string }[];
    cta: string;
    hotline: string;
    menu: string;
    close: string;
    switchLabel: string;
  };
  hero: {
    eyebrow: string;
    titleLead: string;
    titleHighlight: string;
    titleTail: string;
    subtitle: string;
    ctaPrimary: string;
    ctaCall: string;
    ctaZalo: string;
    highlights: { icon: IconName; text: string }[];
    quickTitle: string;
  };
  form: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    service: string;
    services: Record<ServiceKey, string>;
    office: string;
    offices: Record<OfficeKey, string>;
    note: string;
    notePlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successText: string;
    again: string;
    error: string;
    invalidPhone: string;
    agree: string;
    policy: string;
  };
  trust: { icon: IconName; title: string; desc: string }[];
  offer: { eyebrow: string; title: string; subtitle: string; more: string };
  countries: {
    eyebrow: string;
    title: string;
    subtitle: string;
    includesLabel: string;
    visaTypes: string;
    scrollHint: string;
    ctaAll: string;
    extraTitle: string;
    extraSubtitle: string;
    items: {
      key: "korea" | "china";
      name: string;
      short: string;
      image: string;
      imageAlt: string;
      tagline: string;
      visas: { name: string; desc: string }[];
      includes: string[];
      cta: string;
    }[];
  };
  band: string[];
  purposes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { icon: IconName; title: string; desc: string }[];
  };
  why: {
    eyebrow: string;
    title: string;
    desc: string;
    badgeValue: string;
    badgeLabel: string;
    outline: string;
    features: { icon: IconName; title: string; desc: string }[];
    contactTitle: string;
    imageAlt: string;
    points: { icon: IconName; title: string; desc: string }[];
    cta: string;
  };
  stats: { value: number; suffix: string; label: string; note: string }[];
  docs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { icon: IconName; title: string; desc: string; image: string }[];
    priceTitle: string;
    priceRows: { name: string; price: string; unit: string }[];
    priceNote: string;
    priceCta: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; desc: string; points: string[] }[];
    badgeLabel: string;
  };
  ctaBanner: { title: string; text: string; call: string };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { src: string; alt: string; caption: string }[];
  };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  network: {
    eyebrow: string;
    title: string;
    subtitle: string;
    regions: Record<OfficeKey, string>;
    paracel: string;
    spratly: string;
    sea: string;
    mapLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    officesTitle: string;
    offices: Record<OfficeKey, string>;
    directions: string;
    hotlineLabel: string;
  };
  footer: {
    about: string;
    servicesTitle: string;
    services: string[];
    contactTitle: string;
    linksTitle: string;
    translationSite: string;
    facebook: string;
    rights: string;
  };
  mobileBar: { call: string; zalo: string; form: string };
}
