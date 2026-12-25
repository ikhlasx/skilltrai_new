export const AUDIT_HREF = "/free-audit";
export const CONTACT_EMAIL = "hello@skilltrai.com";

/** Cal.com or Calendly event link. When empty, the audit page falls back to "we'll contact you". */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL ?? "";

export type SiteLink = { label: string; href: string };

// Sections on the homepage until the dedicated pages ship.
export const mainNav: SiteLink[] = [
  { label: "Solutions", href: "/#solutions" },
  { label: "Team Coaching", href: "/#coaching" },
  { label: "Community", href: "/#community" },
  { label: "For AI Pros", href: "/#ai-pros" },
];

export const footerNav: { title: string; links: SiteLink[] }[] = [
  {
    title: "For Business",
    links: [{ label: "Free AI Audit", href: AUDIT_HREF }, ...mainNav.slice(0, 3)],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Events", href: "/events" },
      { label: "Careers", href: "/careers" },
      { label: "For AI Pros", href: "/#ai-pros" },
    ],
  },
];
