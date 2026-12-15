"use client";

import Icon from "@/components/Icon";
import { cn } from "@/lib/cn";
import type { Certification } from "@/lib/certifications";
import { useCardStack, type SizeFn } from "@/lib/useCardStack";

const cardSize: SizeFn = (stageW) => {
  const w = Math.round(Math.min(440, Math.max(220, stageW * 0.5)));
  return { w, h: Math.round(w * 0.75) };
};

export default function CertificationStack({ certifications }: { certifications: Certification[] }) {
  const { active, shown, infoVisible, size, goTo, stageProps, cardRef } = useCardStack(
    certifications.length,
    cardSize,
    4000,
  );

  const cert = certifications[shown];

  return (
    <div>
      {/* Stage */}
      <div
        {...stageProps}
        className="relative w-full outline-none"
        style={{ height: size ? `${Math.max(260, size.h + 80)}px` : undefined }}
        aria-label="Certifications"
      >
        <div className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-48 w-[70%] rounded-full bg-white/5 blur-3xl" aria-hidden="true"></div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 w-[76%] rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true"></div>

        <div className="absolute inset-0 flex items-end justify-center" style={{ perspective: "1100px" }}>
          {certifications.map((c, i) => (
            <article
              key={c.name}
              ref={cardRef(i)}
              className="stack-card absolute bottom-0 rounded-2xl border-4 border-white/10 bg-[#0d0d12] overflow-hidden shadow-xl will-change-transform select-none flex items-center justify-center"
              style={size ? { width: `${size.w}px`, height: `${size.h}px` } : undefined}
              data-index={i}
              onClick={() => {
                if (i !== active) goTo(i);
              }}
            >
              {c.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={c.image}
                  alt={`${c.name} certificate`}
                  className="absolute inset-0 h-full w-full object-contain p-4"
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                />
              ) : (
                <span className="font-display text-6xl font-bold text-violet-300/40">{c.issuer.charAt(0) || "·"}</span>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="mt-6 flex items-center justify-center gap-2">
        {certifications.map((c, i) => (
          <button
            key={c.name}
            onClick={() => goTo(i)}
            className={cn("h-2 w-2 rounded-full hover:bg-white/50 transition", i === active ? "bg-white" : "bg-white/30")}
            aria-label={`Go to ${c.name}`}
          ></button>
        ))}
      </div>

      {/* Active certification details */}
      <div
        className="mt-8 max-w-2xl mx-auto text-center transition-opacity duration-300"
        style={{ opacity: infoVisible ? 1 : 0 }}
      >
        <h3 className="text-xl md:text-2xl font-display font-semibold text-white">{cert.name}</h3>
        <p className="mt-2 text-sm text-gray-400">
          {cert.issuer}
          {cert.issued && (
            <span className="text-gray-500">
              {cert.issuer && " · "}
              {cert.issued}
              {cert.expires && ` — ${cert.expires}`}
            </span>
          )}
        </p>
        {cert.credentialId && (
          <p className="mt-1 text-[11px] font-mono text-gray-600 truncate" title={cert.credentialId}>
            ID {cert.credentialId}
          </p>
        )}
        {cert.href && (
          <a
            href={cert.href}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-violet-200 transition-colors"
          >
            View credential
            <Icon name="arrow-up-right-solid" className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
