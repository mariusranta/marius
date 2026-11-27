import { SiteLink } from "@/components/site-link";
import type { ReactNode } from "react";

export function SectionLink({ href, children }: { href: string; children: ReactNode }) {
  return <SiteLink className="section-link" href={href}>{children} <span aria-hidden="true">→</span></SiteLink>;
}
