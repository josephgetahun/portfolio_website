"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/portfolio";

const sectionIds = ["hero", ...navLinks.map((l) => l.id)];

export function SectionIndicator() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className="pointer-events-none fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col gap-3 lg:flex"
      aria-hidden="true"
    >
      {sectionIds.map((id) => (
        <a
          key={id}
          href={`#${id}`}
          className={[
            "pointer-events-auto block h-2 w-2 rounded-full transition-all",
            active === id
              ? "scale-125 bg-accent shadow-[0_0_10px_rgba(0,212,255,0.8)]"
              : "bg-muted/40 hover:bg-accent/60",
          ].join(" ")}
          aria-label={`Go to ${id}`}
        />
      ))}
    </aside>
  );
}
