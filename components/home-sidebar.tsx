import { profile } from "@/lib/profile";

export const sections = [
  { id: "experience", title: "Experience", href: "/resume", linkLabel: "View Full Resume" },
  { id: "projects", title: "Projects", href: "/projects", linkLabel: "View Full Project Archive" },
  { id: "writing", title: "Blog", href: "/blog", linkLabel: "View All Blogs" },
] as const;

export function HomeIntro() {
  return (
    <header id="about" className="intro" tabIndex={-1}>
      <h1 className="sidebar-heading">
        {profile.name}
      </h1>
      <p className="mt-4 text-[20px] font-medium text-heading">Builder</p>
      <p className="mt-4 max-w-[29ch] text-[16px] leading-[26px] text-muted">
        {profile.bio}
      </p>
    </header>
  );
}
