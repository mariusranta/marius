"use client";

import { SiteLink } from "./site-link";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Entry = { id: string; title: string };
type Target = Entry & { element: HTMLElement; region: HTMLElement | null };

export function SectionNav() {
  const pathname = usePathname();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const main = document.querySelector<HTMLElement>("#main-content");
    if (!main) return;
    const content = main;
    const scrollingElement = document.scrollingElement ?? document.documentElement;
    let targets: Target[] = [];
    let frame = 0;

    const getHashId = () => targets.find(({ id }) => window.location.hash === `#${encodeURIComponent(id)}`)?.id;

    function updateFromScroll() {
      const viewportHeight = window.innerHeight;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(0, scrollingElement.scrollHeight - viewportHeight);
      const visible = targets
        .map(({ id, element, region }, index) => {
          const { top, bottom } = (region ?? element).getBoundingClientRect();
          const sectionEnd = region
            ? bottom
            : (targets[index + 1]?.element ?? content).getBoundingClientRect()[index + 1 < targets.length ? "top" : "bottom"];
          return { id, element, top, bottom: sectionEnd };
        })
        .filter(({ top, bottom }) => top < viewportHeight && bottom > 0);

      const hashId = getHashId();
      const hashTarget = visible.find(({ id }) => id === hashId);
      if (hashTarget) {
        // Several anchors can land at the same scroll limit on a short page.
        const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const margin = Number.parseFloat(getComputedStyle(hashTarget.element).scrollMarginTop) || 0;
        const anchorTop = scrollTop + hashTarget.element.getBoundingClientRect().top;
        const anchorScroll = Math.min(maxScroll, Math.max(0, anchorTop - padding - margin));
        if (Math.abs(scrollTop - anchorScroll) <= 2) {
          setActiveId(hashTarget.id);
          return;
        }
      }

      const activationLine = Math.min(120, viewportHeight * 0.25);
      const atBottom = maxScroll > 2 && scrollTop >= maxScroll - 2;
      const active = atBottom
        ? visible.at(-1)
        : visible.find(({ top, bottom }) => top <= activationLine && bottom > activationLine) ?? visible[0];

      setActiveId(active?.id);
    }

    function scheduleUpdate() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateFromScroll);
    }

    function updateFromLocation() {
      const id = getHashId();
      if (id) setActiveId(id);
      else scheduleUpdate();
    }

    function refreshTargets() {
      targets = Array.from(content.querySelectorAll<HTMLHeadingElement>("h2")).flatMap((heading) => {
        const title = heading.textContent?.trim();
        if (!title || heading.closest('[hidden], [aria-hidden="true"], .sr-only') || !heading.getClientRects().length) return [];

        const region = heading.closest<HTMLElement>("section");
        const element = region?.id && region.getAttribute("aria-labelledby") === heading.id ? region : heading;
        if (!element.id) {
          const slug = title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "section";
          let id = slug;
          for (let suffix = 2; document.getElementById(id); suffix++) id = `${slug}-${suffix}`;
          element.id = id;
          if (window.location.hash === `#${encodeURIComponent(id)}`) element.scrollIntoView();
        }

        return [{ id: element.id, title, element, region }];
      });
      setEntries(targets.map(({ id, title }) => ({ id, title })));
    }

    function refresh() {
      refreshTargets();
      scheduleUpdate();
    }

    const sizeObserver = new ResizeObserver(scheduleUpdate);
    sizeObserver.observe(content);
    const contentObserver = new MutationObserver(refresh);
    contentObserver.observe(content, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["class", "hidden", "aria-hidden", "style"],
    });
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", refresh);
    window.addEventListener("hashchange", updateFromLocation);
    frame = requestAnimationFrame(() => {
      refreshTargets();
      updateFromLocation();
    });

    return () => {
      cancelAnimationFrame(frame);
      contentObserver.disconnect();
      sizeObserver.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("hashchange", updateFromLocation);
    };
  }, [pathname]);

  if (entries.length === 0) return null;

  return (
    <nav className="section-nav" aria-label="On this page">
      {entries.map(({ id, title }) => (
        <SiteLink
          key={id}
          href={`#${encodeURIComponent(id)}`}
          aria-current={id === activeId ? "location" : undefined}
          onClick={(event) => {
            if (!event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey) setActiveId(id);
          }}
        >
          <span className="section-marker" aria-hidden="true">#</span>
          {title}
        </SiteLink>
      ))}
    </nav>
  );
}