import { lastUpdated, profile } from "@/lib/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#04060a]">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          © 2026 {profile.name}
          <span className="mx-2 text-white/20">·</span>
          {profile.location}
        </p>
        <div className="flex items-center gap-6">
          <p>Updated {lastUpdated}</p>
          <a
            href="#hero"
            className="text-foreground/70 transition hover:text-accent"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
