import { SiteLink } from "./site-link";
import type { ReactNode } from "react";

type ContentRowProps = {
  title: string;
  href?: string;
  openInNewTab?: boolean;
  subtitle?: string;
  regularSubtitle?: boolean;
  summary?: string;
  meta?: ReactNode;
  children?: ReactNode;
};

export function ContentRow({ title, href, openInNewTab, subtitle, regularSubtitle, summary, meta, children }: ContentRowProps) {
  return (
    <li className="content-row">
      {meta && <div className="row-meta">{meta}</div>}
      <div className="min-w-0 min-[640px]:col-start-2">
        <h3 className="row-title">
          {href ? <SiteLink className="row-link experience-link" href={href} openInNewTab={openInNewTab}>{title}{openInNewTab && /^https?:/.test(href) && <span className="ml-1" aria-hidden="true">↗</span>}</SiteLink> : title}
        </h3>
        {subtitle && <p className={regularSubtitle ? "row-subtitle row-subtitle-regular" : "row-subtitle"}>{subtitle}</p>}
        {summary && <p className="mt-2 text-[15px] leading-6 whitespace-pre-line text-muted">{summary}</p>}
        {children}
      </div>
    </li>
  );
}
