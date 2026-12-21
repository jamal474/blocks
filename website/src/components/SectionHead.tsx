import type { ReactNode } from 'react';

interface SectionHeadProps {
  number: string;
  title: string;
  aside?: ReactNode;
}

/** Opens a section: title and a rule (the number stays as data only). */
export default function SectionHead({ number, title, aside }: SectionHeadProps) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3 border-b border-ink pb-5">
      <h2 className="fx-display text-display-md" data-number={number}>
        {title}
      </h2>
      {aside}
    </div>
  );
}
