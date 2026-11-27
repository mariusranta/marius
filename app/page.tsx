import { Fragment } from "react";
import { ContentRow } from "@/components/content-row";
import { EducationSection } from "@/components/education-section";
import { ExperienceList } from "@/components/experience-list";
import { HomeBio } from "@/components/home-bio";
import { HomeIntro, sections } from "@/components/home-sidebar";
import { PortfolioLayout } from "@/components/portfolio-layout";
import { PageSection } from "@/components/page-section";
import { ProjectRow } from "@/components/project-row";
import { SectionLink } from "@/components/section-link";
import { publishedNotes } from "@/lib/notes";
import { projects } from "@/lib/projects";


const sectionContent = {
  experience: <ExperienceList openInNewTab />,
  projects: (
    <ul className="content-list">
      {projects.map((project) => <ProjectRow key={project.slug} {...project} />)}
    </ul>
  ),
  writing: (
    <ul className="content-list">
      {publishedNotes.map(({ slug, title, summary, publishedOn }) => {
        const year = publishedOn?.slice(0, 4);
        return (
          <ContentRow
            key={slug}
            href={`/blog/${slug}`}
            title={title}
            subtitle={summary}
            regularSubtitle
            meta={<time dateTime={year}>{year}</time>}
          />
        );
      })}
    </ul>
  ),
};

export default function Home() {
  return (
    <PortfolioLayout
      active="/"
      sidebarIntro={<HomeIntro />}
    >
      <HomeBio />
      {sections.map((section) => (
        <Fragment key={section.id}>
          <PageSection section={section}>
            {sectionContent[section.id]}
            {section.id !== "experience" && <SectionLink href={section.href}>{section.linkLabel}</SectionLink>}
          </PageSection>
          {section.id === "experience" && (
            <EducationSection showExchange={false}>
              <SectionLink href={section.href}>{section.linkLabel}</SectionLink>
            </EducationSection>
          )}
        </Fragment>
      ))}
    </PortfolioLayout>
  );
}
