import RootExpo, { project as expoProject } from "@/content/root-expo.mdx";
import Teekkarijayna, { project as videoProject } from "@/content/teekkarijayna.mdx";
import AIWearableHackathon, { project } from "@/content/ai-wearable-hackathon.mdx";

export const projects = [
  { ...videoProject, CaseStudy: Teekkarijayna },
  { ...expoProject, CaseStudy: RootExpo },
  { ...project, CaseStudy: AIWearableHackathon },
];

export function formatProjectDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}
