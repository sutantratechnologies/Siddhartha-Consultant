interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}: SectionHeaderProps) {
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      <span
        className={`inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase ${
          light ? 'text-white/80' : 'text-accent'
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-px w-6 ${light ? 'bg-white/50' : 'bg-accent'}`}
        />
        {eyebrow}
      </span>

      <h2
        className={`mt-4 max-w-2xl font-heading text-3xl leading-[1.18] font-semibold tracking-[-0.025em] sm:text-4xl ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed sm:text-[17px] ${
            light ? 'text-white/80' : 'text-muted'
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

