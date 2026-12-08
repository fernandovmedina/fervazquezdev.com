import SectionHeading from "@/components/SectionHeading";
import { certifications, education, spokenLanguages } from "@/data/education";

const card = "rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-violet-400/40 transition-colors";
const label = "text-[10px] font-bold uppercase tracking-wider text-violet-300";

export default function Education() {
  return (
    <section id="education" className="w-full pb-24 md:pb-32">
      <SectionHeading
        eyebrow="Background"
        title="Education & Certifications"
        subtitle="The formal side of how I learned to build software."
      />

      <div className="max-w-6xl mx-auto px-5 md:px-8 grid md:grid-cols-3 gap-5">
        <div className={`${card} md:col-span-2 flex flex-col gap-3`} data-reveal="up">
          <span className={label}>Education</span>
          <h3 className="text-xl md:text-2xl font-display font-semibold text-white">{education.degree}</h3>
          <p className="text-gray-300">{education.school}</p>
          <p className="text-sm font-mono text-violet-300/80">
            {education.period} <span className="text-gray-500">· {education.location}</span>
          </p>
        </div>

        <div className={`${card} flex flex-col gap-4`} data-reveal="up" data-reveal-delay="0.08">
          <span className={label}>Languages</span>
          <ul className="space-y-3">
            {spokenLanguages.map((l) => (
              <li key={l.name} className="flex items-baseline justify-between gap-3">
                <span className="text-white font-semibold">{l.name}</span>
                <span className="text-sm text-gray-400">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${card} md:col-span-3`} data-reveal="up" data-reveal-delay="0.16">
          <span className={label}>Certifications</span>
          <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5">
            {certifications.map((c) => (
              <li key={c.name} className="flex gap-3 min-w-0">
                <span className="mt-2 shrink-0 h-1 w-1 rounded-full bg-violet-400"></span>
                <div className="min-w-0">
                  <p className="text-white font-medium leading-snug">{c.name}</p>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {c.issuer}
                    {c.issued && (
                      <span className="text-gray-600">
                        {" "}
                        · {c.issued}
                        {c.expires && ` — ${c.expires}`}
                      </span>
                    )}
                  </p>
                  {c.credentialId && (
                    <p className="text-[11px] font-mono text-gray-600 mt-1 truncate" title={c.credentialId}>
                      ID {c.credentialId}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
