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
        <span className="text-sm font-bold tracking-[1px] text-[#D91F26] uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="m-0 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#1E3452] md:text-[40px]">
        {title}
      </h2>
      {description && (
        <p className="m-0 text-[17px] leading-[1.7] text-[#4A5B7F]">
          {description}
        </p>
      )}
    </div>
  );
}
