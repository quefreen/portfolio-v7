import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { CaseBody } from "@/components/case-body";
import { AboutHero } from "@/components/about-hero";
import { AboutExperience } from "@/components/about-experience";
import { AboutToolbox } from "@/components/about-toolbox";
import { Footer } from "@/components/footer";

export const metadata: Metadata = {
  title: "Quefreen — Senior Product Designer",
  description:
    "Quéfreen Almeida — Senior Product Designer with 7+ years shipping high-stakes products across regulated healthcare, complex legacy systems, and 0→1 public health discovery.",
};

const bioParagraphs = [
  "Over the past 7+ years, my career moved from art direction into product design for complex systems. I rebuilt a biotech investor hub ahead of an FDA filing and **cut task completion times by 63%**. I collapsed a 71-field legacy medical request into three steps without touching a single line of backend code. The client came back for a second major project. I also built a 0→1 discovery platform for Gilead, building the experience around the emotional state a person arrives in.",
  "Design work is about navigating constraints. Spotting the right opportunities, negotiating with legal and compliance teams, and reading the true business cost of a feature carry the same weight as the pixel-perfect delivery.",
  "A designer's job runs past the Figma handoff. Products earn trust through predictable behavior and clean execution. That is why I write code. I build my own tools and prototypes with React, Next.js, and Tailwind CSS, including this portfolio, so the engineering reality matches the design intent.",
];

export default function AboutPage() {
  return (
    <div className="flex flex-1 flex-col items-center bg-background font-sans">
      <Nav />
      <AboutHero />
      <CaseBody eyebrow="Bio" paragraphs={bioParagraphs} />
      <AboutExperience />
      <AboutToolbox />
      <div className="h-sp-5 w-full" />
      <Footer />
    </div>
  );
}
