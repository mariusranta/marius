import type { Metadata } from "next";
import { SiteLink } from "@/components/site-link";
import { notFound } from "next/navigation";
import { ProjectThumbnail } from "@/components/project-row";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";
import { projects, formatProjectDate } from "@/lib/projects";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { title, summary } = getProject((await params).slug);
  return { title, description: summary };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { title, summary, date, thumbnail, thumbnailAlt, hideDetailThumbnail, status, CaseStudy } = getProject((await params).slug);

  return (
    <PortfolioLayout
      active="/projects"
      detail
      sidebarIntro={
        <PageIntro title={title} summary={summary}>
          <SiteLink className="back-link" href="/projects">All projects</SiteLink>
          {status && <p className="row-meta">{status}</p>}
          {date && <p className="row-meta"><time dateTime={date}>{formatProjectDate(date)}</time></p>}
        </PageIntro>
      }
    >
      <article aria-labelledby="page-title">
        {thumbnail && !hideDetailThumbnail && <ProjectThumbnail src={thumbnail} alt={thumbnailAlt ?? ""} detail />}
        <div className="case-body"><CaseStudy /></div>
      </article>
    </PortfolioLayout>
  );
}
