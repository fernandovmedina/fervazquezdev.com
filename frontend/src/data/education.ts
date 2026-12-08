export const education = {
  school: "Tecnológico Nacional de México — Campus Saltillo",
  degree: "B.S. in Computer Systems Engineering",
  period: "Jan 2022 — Dec 2026",
  location: "Saltillo, Mexico",
};

export type Certification = {
  name: string;
  issuer: string;
  issued?: string;
  expires?: string;
  credentialId?: string;
};

export const certifications: Certification[] = [
  {
    name: "Claude Academy: Introduction to Model Context Protocol",
    issuer: "Anthropic",
    issued: "Nov 2026",
    credentialId: "bcfcc6e61400c36a66d26fcec2c4b351",
  },
  {
    name: "Claude Academy: Claude Code in Action",
    issuer: "Anthropic",
    issued: "Nov 2026",
    credentialId: "f4606e7ad5ccd43600863b060fa77a76",
  },
  {
    name: "Claude Academy: Claude Code 101",
    issuer: "Anthropic",
    issued: "Nov 2026",
    credentialId: "f3cee1abd5cfa5cfe5935caaf7c475b4",
  },
  {
    name: "Claude Academy: Claude 101",
    issuer: "Anthropic",
    issued: "Nov 2026",
    credentialId: "c420edfefd59f1f77df9108cb60f88ed",
  },
  {
    name: "Google Ads Search Certification",
    issuer: "Google",
    issued: "Nov 2026",
    expires: "Nov 2027",
    credentialId: "f0d842b0-8df5-4eb5-949c-89b9f2c6c1c3",
  },
  {
    name: "Google Analytics Certification",
    issuer: "Google",
    issued: "Nov 2026",
    expires: "Nov 2027",
    credentialId: "897d82c3-48af-4cb8-bc25-311e6b105eb6",
  },
  {
    name: "Networking Basics",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2026",
    credentialId: "5e68da2d-184b-4c7e-973e-3355c9ddf367",
  },
  {
    name: "Networking Devices and Initial Configuration",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2018",
    credentialId: "9d01f96e-5544-4a60-afc2-a394c181b7d7",
  },
  { name: "Linux Fundamentals", issuer: "The Linux Foundation" },
];

export const spokenLanguages = [
  { name: "Spanish", level: "Native" },
  { name: "English", level: "C1 — Fluent" },
];
