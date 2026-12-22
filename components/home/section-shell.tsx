type SectionShellProps = {
  id: string;
  index: string;
  header: string;
  description?: string;
  children: React.ReactNode;
};

export const SectionShell = ({
  id,
  index,
  header,
  description,
  children,
}: SectionShellProps) => {
  return (
    <section id={id} className="mb-20 px-6 py-16 md:mb-32 md:px-12 lg:px-32">
      <div className="mb-10">
        <p className="mb-3 text-xs font-medium tracking-[0.18em] text-text-muted">
          {index}
        </p>

        <h2 className="text-sz-sect leading-tight">{header}</h2>

        {description && (
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-text-muted md:text-base">
            {description}
          </p>
        )}
      </div>

      {children}
    </section>
  );
};
