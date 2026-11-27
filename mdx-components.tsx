import { SiteLink } from "@/components/site-link";
import type { MDXComponents } from "mdx/types";

export function useMDXComponents(): MDXComponents {
  return { a: SiteLink };
}
