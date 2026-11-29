import type { Metadata } from "next";
import { PageSection } from "@/components/page-section";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";

export const metadata: Metadata = { title: "About" };

const bio = { id: "bio", title: "Bio" };

export default function AboutPage() {
  return (
    <PortfolioLayout
      active="/about"
      sidebarIntro={<PageIntro title="About" summary="Long story short." />}
    >
      <PageSection section={bio} hideTitle>
        <div className="about-bio max-w-[65ch] space-y-4 text-base leading-[26px] text-muted">
          <p>Incoming</p>
        </div>
      </PageSection>
    </PortfolioLayout>
  );
}
