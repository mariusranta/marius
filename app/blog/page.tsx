import type { Metadata } from "next";
import { ContentRow } from "@/components/content-row";
import { PageSection } from "@/components/page-section";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";
import { publishedNotes } from "@/lib/notes";

export const metadata: Metadata = { title: "Blogs" };

const categories = [
  { id: "tech", title: "Tech" },
  { id: "sports", title: "Sports" },
] as const;

export default function BlogPage() {
  return (
    <PortfolioLayout active="/blog" sidebarIntro={<PageIntro title="Blogs" />}>
      {categories.map((category) => {
        const posts = publishedNotes.filter((post) => post.category === category.id);
        return (
          <PageSection key={category.id} section={category}>
            {posts.length ? (
              <ul className="content-list">
                {posts.map(({ slug, title, summary, publishedOn }) => (
                  <ContentRow
                    key={slug}
                    href={`/blog/${slug}`}
                    title={title}
                    subtitle={summary}
                    regularSubtitle
                    meta={<time dateTime={publishedOn}>{publishedOn}</time>}
                  />
                ))}
              </ul>
            ) : (
              <p className="text-muted">No posts yet.</p>
            )}
          </PageSection>
        );
      })}
    </PortfolioLayout>
  );
}