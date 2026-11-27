"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export function SidebarSticky({ children }: { children: ReactNode }) {
  const sidebarRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    const desktop = window.matchMedia("(min-width: 1024px)");

    function measure() {
      if (!sidebar || !desktop.matches) {
        sidebar?.removeAttribute("data-overflowing");
        return;
      }

      // Compare two CSS measurements so browser zoom rounds them the same way.
      const style = getComputedStyle(sidebar);
      const minHeight = Number.parseFloat(style.minHeight);
      const inset = Number.parseFloat(style.top) || 0;
      const availableHeight = Number.isFinite(minHeight)
        ? minHeight
        : window.innerHeight - 2 * inset;
      sidebar.toggleAttribute("data-overflowing", sidebar.getBoundingClientRect().height > availableHeight + 1);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(sidebar);
    window.addEventListener("resize", measure);
    measure();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return <aside className="sidebar" ref={sidebarRef}>{children}</aside>;
}
