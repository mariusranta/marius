import type { Metadata } from "next";
import { EducationSection } from "@/components/education-section";
import { ExperienceList } from "@/components/experience-list";
import { PageSection } from "@/components/page-section";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";
import { SkillsList } from "@/components/skills-list";
import { profile } from "@/lib/profile";

export const metadata: Metadata = { title: "Resume" };

const experience = { id: "experience", title: "Experience" };
const tools = { id: "tools", title: "Skills & Tools" };
const certifications = { id: "certifications", title: "Certifications" };

export default function ResumePage() {
  return (
    <PortfolioLayout
      active="/resume"
      sidebarIntro={
        <PageIntro title="Resume">
          <div className="mt-2">
            <p className="text-xl font-semibold text-white">{profile.name}</p>
            <p className="mt-1 text-base text-muted">Full Resume Nov 2026</p>
          </div>
        </PageIntro>
      }
    >
      <PageSection section={experience}>
        <ExperienceList />
      </PageSection>
      <EducationSection />
      <PageSection section={tools}>
        <SkillsList />
      </PageSection>
      <PageSection section={certifications}>
        <ul className="tag-list" aria-label="Certifications">
          <li>Driving Licenses: B, BE</li>
          <li>Drone Qualifications: A1/A3, A2</li>
          <li>Hygiene Passport</li>
          <li>Maine Boat Safety USA</li>
          <li>American Red Cross Lifeguard USA</li>
          <li>PMAF Project Management Foundation Certificate</li>
        </ul>
      </PageSection>
    </PortfolioLayout>
  );
}