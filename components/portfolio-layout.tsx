import { SiteLink } from "./site-link";
import { SidebarSocialLinks } from "./sidebar-social-links";
import type { ReactNode } from "react";
import { Navigation, type NavigationPath } from "./navigation";
import { PageContent } from "./page-content";
import { SectionNav } from "./section-nav";
import { SidebarSticky } from "./sidebar-sticky";

type PortfolioLayoutProps = {
  active?: NavigationPath;
  detail?: boolean;
  sidebarIntro?: ReactNode;
  children: ReactNode;
};

export function PortfolioLayout({ active, detail, sidebarIntro, children }: PortfolioLayoutProps) {
  const className = active === "/" ? "site-container portfolio-layout home-layout" : "site-container portfolio-layout";

  return (
    <div className={className}>
      <SidebarSticky>
        <Navigation active={active} detail={detail} />
        {sidebarIntro}
        <SectionNav />
        <SidebarSocialLinks />
      </SidebarSticky>
      <PageContent>
        {children}
        <footer className="portfolio-footer max-w-[48ch] text-sm leading-5 text-muted">
          <p>
            Loosely designed in <SiteLink href="https://www.figma.com/">Figma</SiteLink> and built with <SiteLink href="https://nextjs.org/">Next.js</SiteLink> and <SiteLink href="https://tailwindcss.com/">Tailwind CSS</SiteLink>.
            {" "}Deployed with <SiteLink href="https://vercel.com/">Vercel</SiteLink>. {"<3"}
          </p>
        </footer>
      </PageContent>
    </div>
  );
}

export function PageIntro({ title, summary, children }: { title: string; summary?: string; children?: ReactNode }) {
  return (
    <header className="case-intro">
      <h1 id="page-title" className="sidebar-heading">{title}</h1>
      {summary && <p className="mt-4 max-w-[55ch] text-lg leading-7 text-muted">{summary}</p>}
      {children && <div className="case-intro-meta">{children}</div>}
    </header>
  );
}
