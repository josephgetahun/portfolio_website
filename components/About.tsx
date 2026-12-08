"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/portfolio";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const info = [
  { label: "Role", value: profile.shortTitle },
  { label: "Focus", value: profile.focus },
  { label: "Experience", value: `${profile.yearsExperience} years` },
  { label: "Location", value: profile.location },
  { label: "Status", value: profile.status },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading title="About" description={profile.summary} />

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <GlassCard hover={false}>
            <p className="mb-4 text-sm font-medium text-foreground">At a glance</p>
            <dl className="space-y-3 text-sm">
              {info.map((row) => (
                <div
                  key={row.label}
                  className="flex flex-col gap-1 border-b border-white/[0.06] pb-3 last:border-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
                >
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="text-foreground sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </GlassCard>

          <div className="grid gap-4 sm:grid-cols-2">
            {profile.differentiators.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.05 }}
              >
                <GlassCard className="h-full">
                  <h3 className="text-base font-medium text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.detail}
                  </p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
