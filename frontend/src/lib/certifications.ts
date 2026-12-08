// Server-only: scans src/assets/certifications at build time.
import { readdirSync } from "node:fs";
import path from "node:path";
import {
  certificationMeta,
  externalCertifications,
  type CertificationMeta,
} from "@/assets/certifications";

export const CERT_DIR = path.join(process.cwd(), "src/assets/certifications");
/** Public URL prefix the files are served under (see app/certifications/[file]/route.ts). */
export const CERT_URL = "/certifications";

export const CERT_MIME: Record<string, string> = {
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

const IMAGE_EXT = [".png", ".webp", ".jpg", ".jpeg", ".svg"];

export type Certification = CertificationMeta & {
  /** URL of the preview image, if any. */
  image?: string;
  /** Where the card links to: verification URL, else the PDF. */
  href?: string;
};

export function listCertificationFiles(): string[] {
  return readdirSync(CERT_DIR).filter((f) => path.extname(f).toLowerCase() in CERT_MIME);
}

function titleFromFile(base: string) {
  return base
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

function issuedSortKey(issued?: string) {
  if (!issued) return -1;
  const [mon, year] = issued.trim().split(/\s+/);
  return Number(year) * 12 + Math.max(0, MONTHS.indexOf(mon.slice(0, 3).toLowerCase()));
}

export function getCertifications(): Certification[] {
  const groups = new Map<string, string[]>();
  for (const file of listCertificationFiles()) {
    const base = file.slice(0, -path.extname(file).length);
    groups.set(base, [...(groups.get(base) ?? []), file]);
  }

  const fromFiles: Certification[] = [...groups].map(([base, files]) => {
    const image = files.find((f) => IMAGE_EXT.includes(path.extname(f).toLowerCase()));
    const pdf = files.find((f) => path.extname(f).toLowerCase() === ".pdf");
    const meta = certificationMeta[base] ?? { name: titleFromFile(base), issuer: "" };
    const url = (f: string) => `${CERT_URL}/${encodeURIComponent(f)}`;
    return {
      ...meta,
      image: image && url(image),
      href: meta.url ?? (pdf && url(pdf)),
    };
  });

  const external: Certification[] = externalCertifications.map((c) => ({ ...c, href: c.url }));

  // Newest first; undated ones last. Stable sort keeps file/declaration order on ties.
  return [...fromFiles, ...external].sort((a, b) => issuedSortKey(b.issued) - issuedSortKey(a.issued));
}
