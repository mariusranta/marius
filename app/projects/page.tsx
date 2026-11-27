import type { Metadata } from "next";
import { PageSection } from "@/components/page-section";
import { ProjectRow } from "@/components/project-row";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";
import { projects } from "@/lib/projects";

export const metadata: Metadata = { title: "Projects" };

const archive = { id: "archive", title: "Project Archive" };

export default function ProjectsPage() {
  return (
    <PortfolioLayout active="/projects" sidebarIntro={<PageIntro title="Projects" />}>
      <PageSection section={archive}>
        <ul className="content-list">
          {projects.map((project) => <ProjectRow key={project.slug} {...project} />)}
        </ul>
      </PageSection>
    </PortfolioLayout>
  );
}
