import type { ReactNode } from "react";
import { ContentRow } from "./content-row";
import { PageSection } from "./page-section";

export const education = { id: "education", title: "Education" };

export function EducationSection({ children, showExchange = true }: { children?: ReactNode; showExchange?: boolean }) {
  return (
    <PageSection section={education}>
      <ul className="content-list" aria-label="Education entries">
        <ContentRow
          title="Bachelor of Science (Technology), Information and Communications Technology"
          meta="2023 — Present"
          subtitle="University of Turku"
          summary="GPA: TBA"
        >
          <ul className="tag-list" aria-label="Skills">
            <li>Python</li>
            <li>Organizational skills</li>
          </ul>
        </ContentRow>
        {showExchange && <ContentRow title="Exchange Studies" subtitle="Birmingham City University" meta="2026 — 2026" />}
      </ul>
      {children}
    </PageSection>
  );
}