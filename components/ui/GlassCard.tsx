import { type HTMLAttributes, type ReactNode } from "react";

type GlassCardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
  hover?: boolean;
};

export function GlassCard({
  children,
  className = "",
  hover = true,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={[
        "rounded-xl border border-white/[0.08] bg-[#0a101c]/70 p-5 backdrop-blur-md",
        hover
          ? "transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-[#0c1422]/85"
          : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
