interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export function SectionHeading({ title, subtitle }: SectionHeadingProps): React.ReactElement {
  return (
    <div className="text-center mb-12">
      <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-primary mb-3">{title}</p>
      {subtitle && <p className="text-[15px] text-gray max-w-md mx-auto">{subtitle}</p>}
    </div>
  );
}
