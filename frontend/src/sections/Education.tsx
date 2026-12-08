import SectionHeading from "@/components/SectionHeading";
import Icon from "@/components/Icon";
import { education, spokenLanguages } from "@/data/education";
import { getCertifications } from "@/lib/certifications";

const card = "rounded-2xl border border-white/10 bg-white/[0.03] p-6 hover:border-violet-400/40 transition-colors";
const label = "text-[10px] font-bold uppercase tracking-wider text-violet-300";

export default function Education() {
  const certifications = getCertifications();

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

        <div className="md:col-span-3 mt-4" data-reveal="up" data-reveal-delay="0.16">
          <span className={label}>Certifications · {certifications.length}</span>
          <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {certifications.map((c) => {
              const inner = (
                <>
                  <div className="relative aspect-[4/3] overflow-hidden bg-white/[0.02] border-b border-white/10 flex items-center justify-center">
                    {c.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={c.image}
                        alt={`${c.name} certificate`}
                        loading="lazy"
                        className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="font-display text-5xl font-bold text-violet-300/40">{c.issuer.charAt(0) || "·"}</span>
                    )}
                  </div>
                  <div className="p-5 flex flex-col gap-1 grow min-w-0">
                    <p className="text-white font-medium leading-snug">{c.name}</p>
                    <p className="text-sm text-gray-500">
                      {c.issuer}
                      {c.issued && (
                        <span className="text-gray-600">
                          {c.issuer && " · "}
                          {c.issued}
                          {c.expires && ` — ${c.expires}`}
                        </span>
                      )}
                    </p>
                    {c.credentialId && (
                      <p className="text-[11px] font-mono text-gray-600 truncate" title={c.credentialId}>
                        ID {c.credentialId}
                      </p>
                    )}
                    {c.href && (
                      <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 group-hover:text-violet-200">
                        View credential
                        <Icon name="arrow-up-right-solid" className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                </>
              );
              const cls =
                "group h-full flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] overflow-hidden transition-colors";
              return (
                <li key={c.name}>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noreferrer" className={`${cls} hover:border-violet-400/40`}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
