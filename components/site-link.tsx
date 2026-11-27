import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type SiteLinkProps = ComponentPropsWithoutRef<"a"> & { openInNewTab?: boolean };

export function SiteLink({ href, openInNewTab = false, ...props }: SiteLinkProps) {
  if (!openInNewTab && href?.startsWith("/") && !href.startsWith("//")) {
    return <Link {...props} href={href} />;
  }

  return (
    <a
      {...props}
      href={href}
      target={openInNewTab ? "_blank" : props.target}
      rel={openInNewTab ? "noopener noreferrer" : props.rel}
    />
  );
}