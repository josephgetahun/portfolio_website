type SectionHeadingProps = {
  title: string;
  description?: string;
};

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="mb-12 max-w-2xl">
      <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-[2.5rem] sm:leading-tight">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[1.05rem] leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </div>
  );
}
