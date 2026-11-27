import type { Metadata } from "next";
import { PageSection } from "@/components/page-section";
import { PageIntro, PortfolioLayout } from "@/components/portfolio-layout";

export const metadata: Metadata = { title: "About" };

const bio = { id: "bio", title: "Bio" };

export default function AboutPage() {
  return (
    <PortfolioLayout
      active="/about"
      sidebarIntro={<PageIntro title="About" summary="Long story short." />}
    >
      <PageSection section={bio} hideTitle>
        <div className="about-bio max-w-[65ch] space-y-4 text-base leading-[26px] text-muted">
          <p>I first used a computer when I was four or five, in a walk-in closet in Rovaniemi, Finland in mid 2000. When I turned six, I sold blue tack wrapped in candy wrappers (lol) in front of our house. At eight, I started playing football. Ever since, I have loved making things with my hands, bringing people together, and finding my own way.</p>
          <p>In my first year of upper secondary school, I moved away from Turku home to Alajärvi. I wanted a clean slate and a chance to figure things out for myself. During that time I lead Counter-Strike teams online and founded a Finnish Discord Counter-Strike community (~6k users today). During military service in 2022, I decided to apply for a degree in information technology. It was something I’d wanted to do for years but had kept to myself.</p>
          <p>Getting into the University of Turku changed things quickly. I met people I wouldn’t have crossed paths with otherwise, got better at working with others, and started to believe that we could make a difference by building things together. I founded Root Expo, an IT career fair in Turku. Over two years, our team brought in more than 2,000 visitors and 30 partners. I have also taught windsurfing at a summer camp in Maine, cycled 1000 km through Finland, founded the largest IT career fair in Finland, and flown drones for forest fertilization in Finland.</p>
          <p>I’ve been entrepreneurial for as long as I can remember, even though I haven’t started a company yet. What I want next is to work on my studies, and build my leadership, software, and hardware foundations for the future opportunities.</p>
        </div>
      </PageSection>
    </PortfolioLayout>
  );
}
