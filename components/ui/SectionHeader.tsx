interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className = "",
}: SectionHeaderProps) {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {eyebrow && (
        <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#D91F26]">
          {eyebrow}
        </span>
      )}
      <h2 className="m-0 font-display text-3xl md:text-4xl font-medium leading-[1.15] tracking-[-0.025em] text-[#1E3452]">
        {title}
      </h2>
      {description && (
        <p className="m-0 max-w-2xl font-sans text-sm md:text-base font-normal leading-relaxed text-[#4A5B7F]">
          {description}
        </p>
      )}
    </div>
  );
}
