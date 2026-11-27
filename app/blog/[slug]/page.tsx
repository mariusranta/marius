import type { Metadata } from "next";
import { SiteLink } from "@/components/site-link";
import { notFound } from "next/navigation";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";
import { publishedNotes } from "@/lib/notes";

type NotePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return publishedNotes.map(({ slug }) => ({ slug }));
}

function getNote(slug: string) {
  return publishedNotes.find((note) => note.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { title, summary } = getNote((await params).slug);
  return { title, description: summary };
}

export default async function NotePage({ params }: NotePageProps) {
  const { title, summary, publishedOn, Content } = getNote((await params).slug);

  return (
    <PortfolioLayout
      active="/blog"
      detail
      sidebarIntro={
        <PageIntro title={title} summary={summary}>
          <SiteLink className="back-link" href="/blog">All blogs</SiteLink>
          <p className="row-meta"><time dateTime={publishedOn}>{publishedOn}</time></p>
        </PageIntro>
      }
    >
      <article aria-labelledby="page-title">
        <div className="case-body"><Content /></div>
      </article>
    </PortfolioLayout>
  );
}
