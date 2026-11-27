"use client";

import type { FocusEvent, ReactNode } from "react";

function keepFocusVisible(event: FocusEvent<HTMLElement>) {
  if (!window.matchMedia("(max-width: 1023px)").matches) return;

  const target = event.target;
  const heading = target.closest(".page-section")?.querySelector(".section-title");
  if (!heading || heading === target) return;

  requestAnimationFrame(() => {
    if (document.activeElement !== target) return;
    const headingBounds = heading.getBoundingClientRect();
    const targetBounds = target.getBoundingClientRect();
    if (headingBounds.top <= 1 && targetBounds.top < headingBounds.bottom + 8) {
      window.scrollBy(0, targetBounds.top - headingBounds.bottom - 8);
    }
  });
}

export function PageContent({ children }: { children: ReactNode }) {
  return <main id="main-content" className="portfolio-content" tabIndex={-1} onFocus={keepFocusVisible}>{children}</main>;
}
