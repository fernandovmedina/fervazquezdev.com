"use client";

import SectionHeading from "@/components/SectionHeading";
import Icon from "@/components/Icon";
import { projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import { useCardStack, type SizeFn } from "@/lib/useCardStack";

const cardSize: SizeFn = (stageW) => {
  const w = Math.round(Math.min(520, Math.max(240, stageW * 0.55)));
  return { w, h: Math.round(w * 0.615) };
};

export default function Projects() {
  const { active, shown, infoVisible, size, goTo, stageProps, cardRef } = useCardStack(projects.length, cardSize);

  const project = projects[shown];

  return (
    <section id="projects" className="w-full pb-24 md:pb-32 overflow-hidden">
      <SectionHeading
        eyebrow="Selected Work"
        title="Projects"
        subtitle="Drag, click or swipe through the stack — every card is a real product I've built."
      />

      <div className="max-w-5xl mx-auto px-5 md:px-8" data-reveal="up">
        {/* Stage */}
        <div
          {...stageProps}
          className="relative w-full outline-none"
          style={{ height: size ? `${Math.max(300, size.h + 80)}px` : undefined }}
          aria-label="Projects"
        >
          {/* background wash / spotlight */}
          <div className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-48 w-[70%] rounded-full bg-white/5 blur-3xl" aria-hidden="true"></div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-40 w-[76%] rounded-full bg-violet-500/10 blur-3xl" aria-hidden="true"></div>

          <div className="absolute inset-0 flex items-end justify-center" style={{ perspective: "1100px" }}>
            {projects.map((p, i) => (
              <article
                key={p.id}
                ref={cardRef(i)}
                className="stack-card absolute bottom-0 rounded-2xl border-4 border-white/10 overflow-hidden shadow-xl will-change-transform select-none"
                style={size ? { width: `${size.w}px`, height: `${size.h}px` } : undefined}
                data-index={i}
                onClick={() => {
                  if (i !== active) goTo(i);
                }}
              >
                <img
                  src={p.image}
                  alt={p.title}
                  className="absolute inset-0 h-full w-full object-cover"
                  draggable={false}
                  loading={i === 0 ? "eager" : "lazy"}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                <div className="relative z-10 flex h-full flex-col justify-end p-5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-violet-300 mb-1">{p.tag}</span>
                  <h3 className="truncate text-lg font-display font-semibold text-white">{p.title}</h3>
                  <p className="mt-1 line-clamp-2 text-sm text-white/80">{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-2">
            {projects.map((p, i) => (
              <button
                key={p.id}
                onClick={() => goTo(i)}
                className={cn("h-2 w-2 rounded-full hover:bg-white/50 transition", i === active ? "bg-white" : "bg-white/30")}
                aria-label={`Go to ${p.title}`}
              ></button>
            ))}
          </div>
        </div>

        {/* Active project details */}
        <div
          className="mt-10 max-w-2xl mx-auto text-center transition-opacity duration-300"
          style={{ opacity: infoVisible ? 1 : 0 }}
        >
          <h3 className="text-2xl font-display font-semibold text-white">{project.title}</h3>
          <p className="text-gray-400 mt-3 leading-relaxed text-sm md:text-base">{project.longDescription}</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {project.tech.map((t) => (
              <span key={t} className="text-xs font-medium text-gray-400 border border-white/10 bg-white/[0.03] rounded-full px-3 py-1">
                {t}
              </span>
            ))}
          </div>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-violet-200 transition-colors"
            >
              View on GitHub
              <Icon name="arrow-up-right-solid" className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
