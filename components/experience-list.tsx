import { ContentRow } from "./content-row";

const experience = [
  {
    title: "Founder, Executive Director",
    subtitle: "Root Expo ry",
    href: "https://rootexpo.fi/",
    skills: ["Sales", "Marketing", "Event production", "Leadership", "Teamwork", "Organizational skills"],
    meta: "12/2024 — Present",
    summary: "I founded an IT career fair in Turku. I defined our vision, mission, and strategy to connect IT talent with employment, built the team and its working culture, led fundraising and financial planning, and secured partnerships. I coordinated marketing, sales, and event production. Across two years, we attracted 2,000+ visitors and 30+ partners. In 2025, we had 1,000+ participants, 16 partners, 25 crew members, and an average participant rating of 4.6/5. In 2026, we more than doubled the number of partners to 34, making our event the largest in its category in Finland.",
  },
  {
    title: "Drone Pilot",
    subtitle: "ForestVital Oy",
    href: "https://forestvital.com/",
    skills: ["A1/A3", "A2", "BE", "BVLOS"],
    meta: "05/2026 — 11/2026",
    summary: "Operated DJI Agras T25, T30, and TopXGun FP700 drones during a seven-month forest fertilization season in Finland, applying boron and nitrogen fertilizers. Supported end-to-end field operations, from transporting drones and equipment by trailer to flying missions and providing customer service. Conducted flights beyond visual line of sight (BVLOS) and gained hands-on experience diagnosing hardware faults and carrying out drone repairs as needed.",
  },
];

export function ExperienceList({ openInNewTab = false }: { openInNewTab?: boolean }) {
  return (
    <ul className="content-list" aria-label="Experience entries">
      {experience.map(({ skills, ...entry }) => (
        <ContentRow key={entry.title} {...entry} openInNewTab={openInNewTab}>
          <ul className="tag-list" aria-label="Skills">
            {skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        </ContentRow>
      ))}
    </ul>
  );
}