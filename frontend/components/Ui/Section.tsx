interface SectionProps {
  title?: string;
  children?: React.ReactNode;
}

export function Section({ title, children }: SectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl text-gray-900 font-semibold">
        {title}
      </h2>
      <div className="text-gray-600 leading-relaxed space-y-2 text-sm md:text-base">
        {children}
      </div>
    </section>
  );
}
