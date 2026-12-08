export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tag: string;
  tech: string[];
  href?: string;
};

export const projects: Project[] = [
  {
    id: "alra-plastic",
    title: "ALRA ERP",
    description: "QR-based traceability PWA for a plastic recycling plant",
    longDescription:
      "Follows every material lot from receiving through grinding, pelletizing and sale or customer return, with inventory by material state, productivity metrics and automated PDF reports sent by email. Multi-step inventory operations are atomic via PostgreSQL RPC functions, role-based access is enforced with Row Level Security, and the app was migrated from Expo/React Native to a Next.js PWA with a dependency-free QR generator and camera scanning — backward-compatible with labels already printed on the plant floor.",
    image: "/projects/alra-plastic.svg",
    tag: "Client · Production",
    tech: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Edge Functions", "Resend", "jsPDF"],
  },
  {
    id: "ccecin-erp",
    title: "CCECIN ERP",
    description: "Offline-first field-service PWA with GPS geofencing",
    longDescription:
      "Mobile-first PWA where fire-extinguisher technicians sign service reports at client plants. Reports persist in IndexedDB and sync in the background through a custom Service Worker, with idempotent sync and server-assigned folio numbers to prevent duplicates. GPS geofencing only lets a report start inside a plant's boundary, with admin-editable areas on a Leaflet map and RLS/trigger-based access control.",
    image: "/projects/ccecin-erp.svg",
    tag: "Client · Production",
    tech: ["Next.js 16", "Server Actions", "React 19", "TypeScript", "Supabase", "PostgreSQL", "IndexedDB", "Leaflet"],
  },
  {
    id: "hermes-agent",
    title: "Hermes AI Agent",
    description: "Self-hosted AI agent & a portfolio that updates itself",
    longDescription:
      "A persistent AI agent on Fedora Linux (systemd, Telegram gateway, scheduled automations) with MCP integrations for GitHub, Supabase and Google Calendar, and 68 skills for code review, PR workflows, debugging and testing across Claude Code, Codex and OpenCode. It powers this portfolio, which updates itself on every push: GitHub Actions routes events through a Cloudflare Tunnel to the agent, so the home server exposes no public ports, with services containerized in Docker.",
    image: "/projects/hermes-agent.svg",
    tag: "AI · In Progress",
    tech: ["Python", "Linux", "Docker", "GitHub Actions", "Cloudflare Tunnel", "MCP", "Claude Code", "Codex"],
    href: "https://github.com/fernandovmedina",
  },
  {
    id: "tindertec",
    title: "Tindertec",
    description: "University social platform — 200+ organic users on launch day",
    longDescription:
      "Social platform for students of TecNM Campus Saltillo. Reached 200+ organic users on its first day with no paid acquisition. After an App Store rejection, the Flutter app was re-engineered as a Next.js, Supabase and Stripe web platform in under three days.",
    image: "/projects/tindertec.svg",
    tag: "Product · Startup",
    tech: ["Flutter", "Next.js", "Supabase", "Stripe"],
  },
  {
    id: "netflix-clone",
    title: "Streaming Platform",
    description: "Service-oriented streaming platform with a Go auth gateway",
    longDescription:
      "Streaming platform built from scratch: a Go authentication gateway (JWT validation, middleware, protected reverse proxying) in front of Go services behind an NGINX load balancer, a relational PostgreSQL schema for catalog, favorites and per-user watch progress, ML-powered recommendations and a hand-crafted Next.js + Tailwind frontend.",
    image: "/projects/netflix-clone.svg",
    tag: "Fullstack · ML",
    tech: ["Next.js", "TypeScript", "Go", "NGINX", "Docker", "PostgreSQL", "Supabase"],
    href: "https://github.com/fernandovmedina",
  },
  {
    id: "xray-diagnosis",
    title: "X-Ray Diagnosis",
    description: "ML model that detects diseases from chest x-ray images",
    longDescription:
      "Medical web app where a doctor uploads an x-ray image and a machine-learning model classifies the disease. Trained with scikit-learn on top of pandas/NumPy pipelines, served through a FastAPI backend with a Next.js frontend.",
    image: "/projects/xray-diagnosis.svg",
    tag: "Machine Learning",
    tech: ["Python", "scikit-learn", "FastAPI", "Next.js", "pandas"],
    href: "https://github.com/fernandovmedina",
  },
  {
    id: "car-advisor",
    title: "Car Advisor",
    description: "ML model that tells you if a used car is worth buying",
    longDescription:
      "The user enters the details of a used car and a machine-learning model predicts whether it is a good buy. Built with a FastAPI backend running scikit-learn models and a Next.js frontend.",
    image: "/projects/car-advisor.svg",
    tag: "Machine Learning",
    tech: ["Python", "FastAPI", "scikit-learn", "Next.js", "NumPy"],
    href: "https://github.com/fernandovmedina",
  },
  {
    id: "logic-exercises",
    title: "Algorithms & Data Structures",
    description: "40+ solved problems — LeetCode, Codeforces, Beecrowd & ICPC",
    longDescription:
      "A continuously growing repository of 40+ solutions in Python: LeetCode (27), Amazon-style interview questions (9), Beecrowd, Codeforces and ICPC — covering hash maps, sliding window, two pointers, backtracking and graph/grid traversal.",
    image: "/projects/logic-exercises.svg",
    tag: "Algorithms",
    tech: ["Python", "Algorithms", "Data Structures"],
    href: "https://github.com/fernandovmedina",
  },
  {
    id: "grandparents-app",
    title: "Grandparents App",
    description: "One-tap photo dialer for elderly people",
    longDescription:
      "Mobile app designed for elderly people who can't read or use phones: a grid with the faces of their family members — tap a face and the phone call starts. Built in the first year I learned to code, with React Native and community libraries for deep linking and calls.",
    image: "/projects/grandparents-app.svg",
    tag: "Mobile",
    tech: ["React Native", "JavaScript"],
    href: "https://github.com/fernandovmedina",
  },
];
