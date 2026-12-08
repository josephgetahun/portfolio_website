"use client";

import { motion } from "framer-motion";
import { certificationsPlaceholder, education } from "@/lib/portfolio";

export function Education() {
  return (
    <section
      id="education"
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#070a11] py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[2.5rem] sm:leading-tight">
            Education
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
            Formal study alongside the work above.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 grid gap-10 border-t border-white/[0.06] pt-10 lg:grid-cols-[1fr_1fr] lg:gap-16"
        >
          <div>
            <p className="text-sm text-muted">{education.dates}</p>
            <h3 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
              {education.degree}
            </h3>
            <p className="mt-3 text-base text-accent">{education.school}</p>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              {education.note}
            </p>
          </div>

          <div className="lg:border-l lg:border-white/[0.06] lg:pl-16">
            <h3 className="text-sm font-medium text-foreground">
              Certifications
            </h3>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-muted">
              {certificationsPlaceholder}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
