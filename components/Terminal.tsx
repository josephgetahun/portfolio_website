"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { profile, projects, skillCategories } from "@/lib/portfolio";

type Line = { type: "in" | "out" | "sys"; text: string };

const BOOT: Line[] = [
  { type: "sys", text: "Try help, whoami, skills, or projects." },
];

function runCommand(raw: string): string[] {
  const cmd = raw.trim().toLowerCase();
  switch (cmd) {
    case "help":
      return [
        "available: help · whoami · skills · projects · clear",
      ];
    case "whoami":
      return [
        profile.name,
        profile.shortTitle,
        `${profile.location} · ${profile.status}`,
        profile.tagline,
      ];
    case "skills":
      return skillCategories.flatMap((c) => [
        `[${c.label}]`,
        c.skills.join(", "),
      ]);
    case "projects":
      return projects.map((p) => `• ${p.title} — ${p.impact}`);
    case "clear":
      return ["__CLEAR__"];
    case "":
      return [];
    default:
      return [`command not found: ${raw}. try help`];
  }
}

export function Terminal() {
  const [lines, setLines] = useState<Line[]>(BOOT);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [lines]);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const value = input;
    setInput("");
    const out = runCommand(value);
    if (out[0] === "__CLEAR__") {
      setLines([]);
      return;
    }
    setLines((prev) => [
      ...prev,
      { type: "in", text: `❯ ${value}` },
      ...out.map((text) => ({ type: "out" as const, text })),
    ]);
  };

  return (
    <div
      className="relative flex h-64 w-full max-w-md flex-col overflow-hidden rounded-xl border border-white/10 bg-[#070d16]/90 font-mono text-[11px] backdrop-blur-md sm:h-72"
      onClick={() => inputRef.current?.focus()}
      role="region"
      aria-label="Interactive terminal"
    >
      <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 text-muted">terminal</span>
      </div>
      <div className="flex-1 space-y-1 overflow-y-auto px-3 py-2 text-muted">
        {lines.map((line, i) => (
          <p
            key={`${i}-${line.text.slice(0, 12)}`}
            className={
              line.type === "in"
                ? "text-accent"
                : line.type === "sys"
                  ? "text-accent-soft/80"
                  : "text-foreground/90"
            }
          >
            {line.text}
          </p>
        ))}
        <div ref={endRef} />
      </div>
      <form
        onSubmit={onSubmit}
        className="flex items-center gap-2 border-t border-white/[0.06] px-3 py-2"
      >
        <span className="text-accent">❯</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="w-full bg-transparent text-foreground outline-none placeholder:text-muted/50"
          placeholder="help"
          aria-label="Terminal command"
          autoComplete="off"
          spellCheck={false}
        />
        <span className="caret-blink h-3 w-1.5 bg-accent" aria-hidden />
      </form>
    </div>
  );
}
