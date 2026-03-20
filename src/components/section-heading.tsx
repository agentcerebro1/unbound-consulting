interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl space-y-4">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-400">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-7 text-slate-400 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
