"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 border-t border-white/[0.06] bg-[#070a11] py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[2.5rem] sm:leading-tight">
            Experience
          </h2>
          <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
            Places I’ve shipped software, and what changed because of it.
          </p>
        </div>

        <ol className="mt-14 space-y-0">
          {experience.map((job, i) => (
            <motion.li
              key={job.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: Math.min(i * 0.04, 0.28) }}
              className="border-t border-white/[0.06] py-10 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[minmax(0,15rem)_1fr] lg:gap-12">
                <div>
                  <p className="text-sm text-muted">{job.dates}</p>
                  <p className="mt-2 text-base font-medium text-accent">
                    {job.company}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-medium tracking-tight text-foreground sm:text-2xl">
                    {job.role}
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {job.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="max-w-2xl text-[15px] leading-relaxed text-muted"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
