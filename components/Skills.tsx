"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/lib/portfolio";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-t border-white/[0.06] py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[2.5rem] sm:leading-tight">
            Skills
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
            Tools I use in production — not a wishlist.
          </p>
        </div>

        <ul className="mt-14 divide-y divide-white/[0.06] border-y border-white/[0.06]">
          {skillCategories.map((cat, i) => (
            <motion.li
              key={cat.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: Math.min(i * 0.03, 0.24) }}
              className="grid gap-3 py-6 sm:grid-cols-[minmax(0,11rem)_1fr] sm:gap-10 md:grid-cols-[minmax(0,14rem)_1fr]"
            >
              <h3 className="text-sm font-medium text-foreground/90 sm:pt-0.5">
                {cat.label}
              </h3>
              <p className="font-mono text-[13px] leading-7 text-muted sm:text-sm">
                {cat.skills.join("  ·  ")}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
