"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Download, ArrowDown } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/lib/portfolio";
import { ParticleFieldFallback } from "@/components/ParticleFieldFallback";
import { Terminal } from "@/components/Terminal";

const ParticleField = dynamic(
  () =>
    import("@/components/ParticleField").then((m) => m.ParticleField),
  { ssr: false, loading: () => <ParticleFieldFallback /> },
);

function canUse3D(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  if (window.matchMedia("(pointer: coarse)").matches && window.innerWidth < 900) {
    return false;
  }
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      canvas.getContext("webgl") || canvas.getContext("experimental-webgl"),
    );
  } catch {
    return false;
  }
}

export function Hero() {
  const [use3D, setUse3D] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setUse3D(canUse3D());
    setReady(true);
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(0,212,255,0.08),_transparent_55%)]" />
        <div className="grid-overlay absolute inset-0 opacity-40" />
        {ready ? (
          use3D ? (
            <ParticleField />
          ) : (
            <ParticleFieldFallback />
          )
        ) : (
          <ParticleFieldFallback />
        )}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06 }}
            className="mt-4 max-w-lg text-xl font-medium text-foreground/85 sm:text-2xl"
          >
            {profile.shortTitle}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-5 max-w-lg text-base leading-relaxed text-muted"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-sm font-medium text-[#041018] transition hover:bg-[#7ae7ff] active:translate-y-px"
            >
              See projects
              <ArrowDown size={16} />
            </a>
            <a
              href={profile.resumePath}
              download
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-foreground transition hover:border-accent/40 hover:text-accent active:translate-y-px"
            >
              Download resume
              <Download size={16} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-12 flex items-center gap-4"
          >
            <div
              className="flex h-16 w-16 items-center justify-center rounded-full border border-white/12 bg-[#0c1422] text-sm font-semibold tracking-wide text-accent"
              aria-hidden="true"
            >
              YG
            </div>
            <div className="text-sm text-muted">
              <p className="text-foreground/90">{profile.location}</p>
              <p className="mt-0.5">{profile.status}</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16 }}
          className="justify-self-stretch lg:justify-self-end"
        >
          <Terminal />
        </motion.div>
      </div>
    </section>
  );
}
