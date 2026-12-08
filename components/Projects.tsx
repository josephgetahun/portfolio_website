"use client";

import {
  useCallback,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects, socials, type Project } from "@/lib/portfolio";

const motifs: Record<
  string,
  { wash: string; orb: string; grid: string }
> = {
  ethiolottery: {
    wash: "from-cyan-500/20 via-blue-600/5 to-transparent",
    orb: "bg-cyan-400/30",
    grid: "rgba(0,212,255,0.12)",
  },
  kuas24: {
    wash: "from-blue-500/20 via-indigo-500/5 to-transparent",
    orb: "bg-blue-400/25",
    grid: "rgba(96,165,250,0.12)",
  },
  maternity: {
    wash: "from-sky-400/15 via-teal-500/5 to-transparent",
    orb: "bg-teal-300/25",
    grid: "rgba(45,212,191,0.1)",
  },
  loche: {
    wash: "from-violet-500/15 via-cyan-500/5 to-transparent",
    orb: "bg-violet-400/20",
    grid: "rgba(167,139,250,0.1)",
  },
};

function ProjectVisual({ projectId }: { projectId: string }) {
  const motif = motifs[projectId] ?? motifs.ethiolottery;

  return (
    <div className="relative h-full min-h-[200px] overflow-hidden rounded-2xl border border-white/10 bg-[#060a12] sm:min-h-[240px] lg:min-h-full">
      <div
        className={`absolute inset-0 bg-gradient-to-br ${motif.wash}`}
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage: `
            linear-gradient(${motif.grid} 1px, transparent 1px),
            linear-gradient(90deg, ${motif.grid} 1px, transparent 1px)
          `,
          backgroundSize: "28px 28px",
          maskImage:
            "radial-gradient(ellipse at 70% 40%, black 20%, transparent 70%)",
        }}
        aria-hidden
      />
      <div
        className={`absolute -top-10 -right-8 h-44 w-44 rounded-full ${motif.orb} blur-3xl`}
        aria-hidden
      />
      <div
        className={`absolute bottom-6 left-8 h-28 w-28 rounded-full ${motif.orb} blur-2xl`}
        aria-hidden
      />

      {/* Abstract product frame */}
      <div className="absolute inset-6 flex flex-col justify-between sm:inset-8">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent/80" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/10" />
        </div>
        <div className="space-y-2.5">
          <div className="h-2 w-2/3 max-w-[180px] rounded-full bg-white/15" />
          <div className="h-2 w-1/2 max-w-[120px] rounded-full bg-white/10" />
          <div className="mt-4 grid grid-cols-3 gap-2">
            <div className="h-14 rounded-lg border border-white/10 bg-white/[0.04]" />
            <div className="h-14 rounded-lg border border-accent/20 bg-accent/10" />
            <div className="h-14 rounded-lg border border-white/10 bg-white/[0.04]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [open, setOpen] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 40 });
  const cardRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const number = String(index + 1).padStart(2, "0");

  const onMove = useCallback((e: MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: reduceMotion ? 0.2 : 0.55,
        delay: reduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#080c14]/90"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${spot.x}% ${spot.y}%, rgba(0,212,255,0.12), transparent 42%)`,
        }}
        aria-hidden
      />

      <span
        className="pointer-events-none absolute -top-6 -right-2 select-none font-mono text-[7rem] leading-none font-semibold text-white/[0.03] sm:text-[9rem]"
        aria-hidden
      >
        {number}
      </span>

      <div className="relative grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="order-2 p-6 sm:p-8 lg:order-1 lg:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
              Project {number}
            </span>
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted transition hover:border-accent/40 hover:text-accent"
              >
                Visit live
                <ArrowUpRight size={12} />
              </a>
            ) : null}
          </div>

          <h3 className="mt-4 text-3xl font-semibold tracking-tight text-foreground transition duration-300 group-hover:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
            {project.title}
          </h3>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {project.impact}
          </p>

          <div className="mt-8 flex items-end gap-3 border-t border-white/[0.06] pt-6">
            <p className="text-4xl font-semibold tracking-tight text-accent sm:text-5xl">
              {project.metric}
            </p>
            <p className="mb-1.5 max-w-[10rem] text-sm leading-snug text-muted">
              {project.metricLabel}
            </p>
          </div>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-foreground/75"
              >
                {tag}
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="mt-8 inline-flex items-center gap-3 text-sm font-medium text-foreground transition hover:text-accent"
            aria-expanded={open}
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.03]">
              <motion.span
                animate={{ rotate: open ? 45 : 0 }}
                transition={{ duration: 0.25 }}
                className="absolute h-px w-3.5 bg-current"
              />
              <motion.span
                animate={{ opacity: open ? 0 : 1 }}
                className="absolute h-3.5 w-px bg-current"
              />
            </span>
            {open ? "Hide case study" : "Open case study"}
          </button>
        </div>

        <div className="order-1 p-4 pb-0 sm:p-6 sm:pb-0 lg:order-2 lg:p-6 lg:pl-0">
          <div className="h-full transition duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.01]">
            <ProjectVisual projectId={project.id} />
          </div>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="border-t border-white/[0.06] px-6 pt-2 pb-8 sm:px-8 lg:px-10">
              <motion.dl
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: { staggerChildren: reduceMotion ? 0 : 0.06 },
                  },
                }}
                className="grid gap-6 pt-6 md:grid-cols-2"
              >
                {(
                  [
                    ["Objective", project.objective],
                    ["Approach", project.approach],
                    ["Tools", project.tools.join(" · ")],
                    ["Outcome", project.outcome],
                  ] as const
                ).map(([label, value]) => (
                  <motion.div
                    key={label}
                    variants={{
                      hidden: { opacity: 0, y: 8 },
                      show: { opacity: 1, y: 0 },
                    }}
                    className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5"
                  >
                    <dt className="text-xs font-medium tracking-wide text-accent uppercase">
                      {label}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-muted">
                      {value}
                    </dd>
                  </motion.div>
                ))}
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 8 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="rounded-2xl border border-accent/20 bg-accent/[0.04] p-5 md:col-span-2"
                >
                  <dt className="text-xs font-medium tracking-wide text-accent uppercase">
                    Lessons
                  </dt>
                  <dd className="mt-2 max-w-3xl text-sm leading-relaxed text-foreground/85">
                    {project.lessons}
                  </dd>
                </motion.div>
              </motion.dl>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.article>
  );
}

export function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 45% at 50% -10%, rgba(0,212,255,0.1), transparent 55%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: reduceMotion ? 0.2 : 0.5 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs tracking-[0.2em] text-accent uppercase">
              Selected work
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.05]">
              Projects that
              <span className="mt-1 block text-gradient-accent">
                leave a mark.
              </span>
            </h2>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-muted">
              National-scale backends, telehealth in the field, and consumer
              apps with real users — open any case study for the full story.
            </p>
          </motion.div>

          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-foreground transition hover:border-accent/40 hover:text-accent lg:self-auto"
          >
            Browse GitHub
            <ArrowUpRight
              size={14}
              className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div className="mt-16 space-y-8 lg:mt-20 lg:space-y-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
