export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  bullets: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    company: "Justia",
    role: "SEO Intern — Internal Tools Engineering (SEO Team Tools)",
    period: "2026 — Present",
    location: "Remote",
    current: true,
    bullets: [
      "Designed and built GBP Optimizer, an internal platform that audits, monitors and edits law firms' Google Business Profile listings against Justia's local SEO guidelines — a step toward replacing a paid third-party tool.",
      "Built an audit engine that scores each listing from 0 to 100 using 36 versioned rules across 6 weighted sections (core listing, reviews, posts, citations, website, services) and returns prioritized recommendations.",
      "Built daily change monitoring as a scheduled job on AWS ECS + EventBridge with a Redis lock to prevent concurrent runs, sending one grouped alert per listing with an HMAC-SHA256 signed \"Mark as reviewed\" link and open tracking.",
      "Implemented guarded profile edits through the Google Business Profile API: diff preview, dry-run validation, apply, then a re-read of the profile to confirm the change.",
      "Built sitemap-based site analysis, a Common Crawl backlink view and 52-week performance dashboards (Chart.js) with accessible data tables.",
    ],
    tech: ["Node.js", "Express", "Handlebars", "Sequelize", "MySQL", "Go", "Docker", "AWS", "Redis", "Chart.js", "Laravel"],
  },
  {
    company: "Roceel",
    role: "Full-Stack Developer",
    period: "Jan 2026 — Dec 2026",
    location: "Ramos Arizpe, Mexico",
    current: true,
    bullets: [
      "Developing a custom ERP for customer records, electric-motor repair workflows, inventory and staff, replacing manual processes.",
      "Role-based modules for every department (HR, finance, logistics and workshop) plus a dedicated client portal.",
      "Facial-recognition attendance and barcode scans at each workstation for full traceability, from workshop entry to client return.",
    ],
    tech: ["Go", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    company: "Neurovix",
    role: "Founder & Software Engineer",
    period: "Jan 2025 — Present",
    location: "Mexico",
    current: true,
    bullets: [
      "Founded a software development and automation company and delivered 20+ production web and mobile applications for schools, construction firms, industrial companies and local businesses.",
      "Own the full lifecycle — requirements, deployment and maintenance — for client ERPs, offline-first PWAs and AI automations.",
      "Clients include ALRA Plastic (recycling traceability), CCECIN (fire-extinguisher field service), MbsMexico (construction) and AG Maquinado (CNC workshop).",
    ],
    tech: ["Next.js", "TypeScript", "Go", "PostgreSQL", "Supabase", "Flutter"],
  },
  {
    company: "Tindertec",
    role: "Founder & Lead Developer",
    period: "2026",
    location: "Saltillo, Mexico",
    bullets: [
      "Launched a university social platform for TecNM Saltillo that attracted 200+ organic users on its first day with no paid acquisition.",
      "Re-engineered the Flutter mobile app as a Next.js, Supabase and Stripe web platform in under three days after an App Store rejection.",
    ],
    tech: ["Flutter", "Next.js", "Supabase", "Stripe"],
  },
  {
    company: "Cima Informática",
    role: "Web Developer",
    period: "2023 — 2025",
    location: "Mexico",
    bullets: [
      "Delivered websites and digital workflows for educational, government and industrial clients.",
      "Focused on cutting manual administrative work for every client.",
    ],
    tech: ["JavaScript", "React", "WordPress", "MySQL"],
  },
  {
    company: "SuperMarketML",
    role: "Human Resources Assistant & Automation Developer",
    period: "2020 — 2023",
    location: "Mexico",
    bullets: [
      "Digitized HR intake and internal processes with custom forms and workflow automations, reducing repetitive data entry and paper-based coordination.",
      "Replaced a fully manual attendance process with an RFID + facial-recognition system, eliminating daily spreadsheet capture and identity fraud between employees.",
    ],
    tech: ["Python", "JavaScript", "MySQL"],
  },
];
