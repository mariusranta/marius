import type { Metadata } from "next";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <PortfolioLayout active="/about" sidebarIntro={<PageIntro title="About" />}>
      <p className="text-base leading-[26px] text-muted">Incoming</p>
    </PortfolioLayout>
  );
}
