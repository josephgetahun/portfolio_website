"use client";

import { FormEvent, useMemo, useState } from "react";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { profile, socials } from "@/lib/portfolio";
import { getFormspreeEndpoint, submitContact } from "@/lib/formspree";

type Status = "idle" | "loading" | "success" | "error";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

const fieldClass =
  "w-full border-0 border-b border-white/15 bg-transparent px-0 py-3 text-base text-foreground outline-none transition placeholder:text-muted/50 focus:border-accent";

export function Contact() {
  const configured = useMemo(() => Boolean(getFormspreeEndpoint()), []);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Add your name.";
    if (!email.trim()) next.email = "Add your email.";
    else if (!isValidEmail(email.trim())) next.email = "That email doesn’t look right.";
    if (!message.trim() || message.trim().length < 10) {
      next.message = "A bit more detail helps — at least a sentence.";
    }
    setFieldErrors(next);
    if (Object.keys(next).length) return;

    setStatus("loading");
    setError(null);
    const result = await submitContact({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    if (result.ok) {
      setStatus("success");
      setName("");
      setEmail("");
      setMessage("");
      return;
    }
    setStatus("error");
    setError(result.error);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.06] bg-[#060910]"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 100% 0%, rgba(0,212,255,0.09), transparent 55%), radial-gradient(ellipse 50% 40% at 0% 100%, rgba(59,130,246,0.07), transparent 50%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <div className="max-w-3xl">
          <p className="text-sm text-accent">{profile.status}</p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
            Got a role or a project?
            <span className="mt-2 block text-muted">Write me.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            {status === "success" ? (
              <div className="flex min-h-[280px] flex-col justify-center border border-white/10 bg-white/[0.02] px-6 py-10 sm:px-8">
                <p className="text-2xl font-medium text-foreground">
                  Got it — thanks.
                </p>
                <p className="mt-3 max-w-md text-base leading-relaxed text-muted">
                  I’ll read this and get back to you. If it’s time-sensitive,
                  email me directly.
                </p>
                <button
                  type="button"
                  className="mt-8 self-start text-sm text-accent underline-offset-4 hover:underline"
                  onClick={() => setStatus("idle")}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-8" noValidate>
                {!configured ? (
                  <p className="text-sm text-amber-200/90">
                    Form isn’t wired yet. Set{" "}
                    <code className="text-amber-100">NEXT_PUBLIC_FORMSPREE_ID</code>{" "}
                    in <code className="text-amber-100">.env.local</code>, or use
                    email below.
                  </p>
                ) : null}

                <div className="grid gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="sr-only">
                      Name
                    </label>
                    <input
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={fieldClass}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                    {fieldErrors.name ? (
                      <p className="mt-2 text-xs text-red-400">
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>
                  <div>
                    <label htmlFor="email" className="sr-only">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={fieldClass}
                      placeholder="Email"
                      autoComplete="email"
                    />
                    {fieldErrors.email ? (
                      <p className="mt-2 text-xs text-red-400">
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="sr-only">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`${fieldClass} min-h-[120px] resize-y`}
                    placeholder="What are you working on?"
                  />
                  {fieldErrors.message ? (
                    <p className="mt-2 text-xs text-red-400">
                      {fieldErrors.message}
                    </p>
                  ) : null}
                </div>

                {error ? (
                  <p className="text-sm text-red-400" role="alert">
                    {error}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="group inline-flex items-center gap-3 border-b border-accent pb-1 text-sm font-medium text-accent transition hover:text-[#7ae7ff] disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Sending
                    </>
                  ) : (
                    <>
                      Send message
                      <ArrowUpRight
                        size={16}
                        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          <aside className="flex flex-col justify-between gap-10 lg:border-l lg:border-white/[0.06] lg:pl-12">
            <div>
              <p className="text-sm text-muted">Prefer a direct line</p>
              <a
                href={socials.email}
                className="mt-4 block break-all text-xl font-medium tracking-tight text-foreground transition hover:text-accent sm:text-2xl"
              >
                {profile.email}
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
                Based in {profile.location}. Happy to talk about full-stack
                roles, contract work, or a specific build.
              </p>
            </div>

            <ul className="space-y-0 divide-y divide-white/[0.06] border-y border-white/[0.06]">
              <li>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-sm text-foreground transition hover:text-accent"
                >
                  LinkedIn
                  <ArrowUpRight
                    size={16}
                    className="text-muted transition group-hover:text-accent"
                  />
                </a>
              </li>
              <li>
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-sm text-foreground transition hover:text-accent"
                >
                  GitHub
                  <ArrowUpRight
                    size={16}
                    className="text-muted transition group-hover:text-accent"
                  />
                </a>
              </li>
              <li>
                <a
                  href={profile.resumePath}
                  download
                  className="group flex items-center justify-between py-4 text-sm text-foreground transition hover:text-accent"
                >
                  Resume PDF
                  <ArrowUpRight
                    size={16}
                    className="text-muted transition group-hover:text-accent"
                  />
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
