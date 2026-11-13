export function monthCount(start: string, end: string) {
  const [sy, sm] = start.split("-").map(Number);
  const [ey, em] = end.split("-").map(Number);
  return (ey - sy) * 12 + em - sm + 1;
}

export function monthLabel(value: string) {
  return new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${value}-01T00:00:00Z`));
}

export const experiences = [
  {
    id: "emergent", company: "Emergent", website: "https://emergent.sh", logo: "emergent.png",
    title: "AI Agent Reliability Engineer", start: "2026-04", end: "2026-05", location: "Bangalore, India",
    summary: "Making AI-built applications reliable, from debugging to delivery.",
    highlights: ["50+ applications debugged", "48-hour Dentsu delivery", "Backend reliability"],
    groups: [
      { title: "Application reliability", points: ["Debugged 50+ user applications, resolving API, database-schema, and deployment issues.", "Validated fixes with users to make sure their applications worked beyond the initial patch.", "Resolved backend bugs in GitHub branch synchronization and idempotency."] },
      { title: "Rapid delivery", points: ["Built Dentsu’s interactive, canvas-style evaluation site in 48 hours."] },
    ],
  },
  {
    id: "zuvees", company: "Zuvees", website: "https://zuvees.com", logo: "zuvees.png",
    title: "Software Development Engineer", start: "2025-01", end: "2025-12", location: "Bangalore, India",
    summary: "Built storefronts, internal systems, and growth infrastructure as part of the founding tech team.",
    highlights: ["Founding tech team", "Pre-placement offer", "40% lower CAC", "90% tracking accuracy"],
    groups: [
      { title: "Key contributions", points: [
        "Built Shopify storefronts and landing pages, raising the mobile Lighthouse score from 40 to 85.",
        "Built ZIST’s backend APIs and RBAC for four teams; centralized orders from Shopify webhooks and marketplace ticket photos, cutting tracking time by 40%.",
        "Designed normalized order and catalog schemas and integrated S3 uploads, ZeptoMail, and automated retention and abandoned-cart emails.",
        "Developed a React Checkout UI Extension and dynamic order forms to improve the checkout experience.",
        "Moved 15+ GTM, GA4, and Google Ads events server-side, raising purchase accuracy from 60% to 90% and reducing CAC by 40%.",
        "Guided three interns on NPS and rider-tracking modules: scoped tasks, cleared blockers, reviewed code, and tracked delivery.",
      ] },
    ],
  },
  {
    id: "moveinsync", company: "MoveInSync", website: "https://moveinsync.com", logo: "moveinsync.png",
    title: "Frontend Developer", start: "2024-06", end: "2024-08", location: "Bangalore, India",
    summary: "Building clearer interfaces for employee transport operations.",
    highlights: ["30+ profile fields rebuilt", "Dynamic forms", "Safety & compliance"],
    groups: [
      { title: "Forms & employee safety", points: ["Developed dynamic nested forms with conditional rendering, live validation, responsive layouts, and API integrations.", "Rebuilt employee profiles with 30+ fields to support transport safety checks and compliance."] },
      { title: "Meetings & API integration", points: ["Built meeting views supporting multiple meeting types and integrated API data across organizations."] },
    ],
  },
];

export const skills = [
  ["HTML", "html5"], ["CSS", "css3"], ["JavaScript", "javascript"],
  ["TypeScript", "typescript"], ["Python", "python"], ["SQL", "sql"],
  ["React", "react"], ["Next.js", "nextjs"], ["AngularJS", "angularjs"],
  ["Node.js", "nodejs"], ["Express", "express"], ["FastAPI", "fastapi"],
  ["Shopify", "shopify"], ["PostgreSQL", "postgresql"], ["MySQL", "mysql"],
  ["MongoDB", "mongodb"], ["Redis", "redis"], ["Git", "git"],
  ["AWS", "amazonwebservices"], ["Docker", "docker"],
  ["GitHub Actions", "githubactions"], ["Tailwind CSS", "tailwindcss"],
];
