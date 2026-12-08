// Serves the files in src/assets/certifications at /certifications/<file>,
// prerendered at build time.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { CERT_DIR, CERT_MIME, listCertificationFiles } from "@/lib/certifications";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return listCertificationFiles().map((file) => ({ file }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const file = path.basename(decodeURIComponent((await params).file));
  const body = await readFile(path.join(CERT_DIR, file));
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": CERT_MIME[path.extname(file).toLowerCase()] ?? "application/octet-stream",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
