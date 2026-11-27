import { SiteLink } from "@/components/site-link";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";

export default function NotFound() {
  return (
    <PortfolioLayout sidebarIntro={<PageIntro title="Page not found" summary="This page could not be found." />}>
      <SiteLink className="back-link" href="/">Back to Home</SiteLink>
    </PortfolioLayout>
  );
}
