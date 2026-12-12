import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = true,
  as = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  center?: boolean;
  as?: "h1" | "h2";
}) {
  const Tag = as;
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">
          {eyebrow}
        </span>
      )}
      <Tag className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl md:text-[2.75rem] md:leading-[1.12]">
        {title}
      </Tag>
      {description && (
        <p className="mt-4 text-base text-slate-600 leading-relaxed sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
