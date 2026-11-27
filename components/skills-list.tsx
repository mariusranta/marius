const groups = [
  { name: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "C", "Bash", "PowerShell"] },
  { name: "Frontend", items: ["React", "Next.js", "Astro", "Tailwind CSS"] },
  { name: "Backend", items: ["Node.js", "REST"] },
  { name: "Cloud & Hosting", items: ["Vercel", "MongoDB", "PostgreSQL"] },
  { name: "Design & Creative", items: ["Figma", "DaVinci Resolve", "Adobe Premiere", "Photoshop", "GIMP", "Audacity", "FL Studio"] },
  { name: "Other", items: ["Windows", "Git"] },
] as const;

export function SkillsList() {
  return (
    <div className="space-y-7">
      {groups.map(({ name, items }) => (
        <div key={name}>
          <h3 className="row-title text-muted">{name}</h3>
          <ul className="tag-list" aria-label={name}>
            {items.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}