import type { ReactNode } from "react";

export type Section = {
  id: string;
  title: string;
};

export function PageSection({ section: { id, title }, children, hideTitle = false }: { section: Section; children: ReactNode; hideTitle?: boolean }) {
  return (
    <section className="page-section" aria-labelledby={id}>
      <h2 className={hideTitle ? "sr-only" : "section-title"} id={id} tabIndex={-1}>{title}</h2>
      {children}
    </section>
  );
}
