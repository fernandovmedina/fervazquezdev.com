// Certifications shown in the "Education & Certifications" section.
//
// HOW IT WORKS
// - Every .pdf / .png / .jpg / .jpeg / .webp / .svg file in this folder is picked
//   up automatically at build time and rendered on the site. No code changes needed.
// - Files that share a base name are one certificate: the image is the preview and
//   the PDF is what the card links to (e.g. `my-cert.png` + `my-cert.pdf`).
//   A PDF on its own still renders, with a document placeholder as its preview.
// - To give a file a proper title, issuer and date, add an entry below keyed by its
//   base name (file name without the extension). Without one, the title is derived
//   from the file name.
// - Certificates you don't have a file for go in `externalCertifications`.

export type CertificationMeta = {
  name: string;
  issuer: string;
  /** "Mon YYYY", e.g. "Nov 2026". Used for sorting, newest first. */
  issued?: string;
  expires?: string;
  credentialId?: string;
  /** Public verification URL. Takes priority over the PDF as the card's link. */
  url?: string;
};

export const certificationMeta: Record<string, CertificationMeta> = {
  "claude-academy-badge-introduction-to-model-context-protocol": {
    name: "Claude Academy: Introduction to Model Context Protocol",
    issuer: "Anthropic",
    issued: "Nov 2026",
    credentialId: "bcfcc6e61400c36a66d26fcec2c4b351",
    url: "https://academy.claude.com/verify/bcfcc6e61400c36a66d26fcec2c4b351",
  },
  "claude-academy-badge-claude-code-in-action": {
    name: "Claude Academy: Claude Code in Action",
    issuer: "Anthropic",
    issued: "Nov 2026",
    credentialId: "f4606e7ad5ccd43600863b060fa77a76",
    url: "https://academy.claude.com/verify/f4606e7ad5ccd43600863b060fa77a76",
  },
  "claude-academy-badge-claude-code-101": {
    name: "Claude Academy: Claude Code 101",
    issuer: "Anthropic",
    issued: "Nov 2026",
    credentialId: "f3cee1abd5cfa5cfe5935caaf7c475b4",
    url: "https://academy.claude.com/verify/f3cee1abd5cfa5cfe5935caaf7c475b4",
  },
  "claude-academy-badge-claude-101": {
    name: "Claude Academy: Claude 101",
    issuer: "Anthropic",
    issued: "Nov 2026",
    credentialId: "c420edfefd59f1f77df9108cb60f88ed",
    url: "https://academy.claude.com/verify/c420edfefd59f1f77df9108cb60f88ed",
  },
  networking_basics: {
    name: "Networking Basics",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2026",
    credentialId: "5e68da2d-184b-4c7e-973e-3355c9ddf367",
  },
  initial_configuration: {
    name: "Networking Devices and Initial Configuration",
    issuer: "Cisco Networking Academy",
    issued: "Nov 2018",
    credentialId: "9d01f96e-5544-4a60-afc2-a394c181b7d7",
  },
};

export const externalCertifications: CertificationMeta[] = [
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
  { name: "Linux Fundamentals", issuer: "The Linux Foundation" },
];
