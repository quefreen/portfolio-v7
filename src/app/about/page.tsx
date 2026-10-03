import type { Metadata } from "next";
import { Container, Grid } from "@/components/grid";
import { AboutToolbox } from "@/components/about-toolbox";
import { Footer } from "@/components/footer";
import { ClientAvatars } from "./client-avatars";
import { WorkCard } from "./work-card";

export const metadata: Metadata = {
  title: "Quefreen — Senior Product Designer",
  description:
    "Quéfreen Almeida — Senior Product Designer with 7+ years shipping high-stakes products across regulated healthcare, complex legacy systems, and 0→1 public health discovery.",
};

const experience: { company: string; clients?: string[]; period: string; role: string }[] = [
  { company: "Competitive Edge", clients: ["Merck", "Procter & Gamble", "AstraZeneca", "Danone"], period: "2022 — Present", role: "Senior Product Designer" },
  { company: "IPG Health", clients: ["Gilead", "Nestlé", "Bristol Myers Squibb", "Bayer"], period: "2020 — 2022", role: "Product Designer" },
  { company: "Tugarê", clients: ["Zoetis", "Takeda", "Libbs"], period: "2019 — 2020", role: "UI Designer (Founding Digital Role)" },
  { company: "FSB Comunicação", clients: ["iFood", "Heineken", "B3"], period: "2018 — 2019", role: "Art Director (Innovation Team)" },
  { company: "Jawa Agência", clients: ["HBO", "ESPN", "Fanatee"], period: "2016 — 2018", role: "Art Director" },
  { company: "Multiple Agencies & Studios", period: "2008 — 2016", role: "Art Direction & Visual Foundation" },
];

const paragraphs = [
  "I started in art direction and spent the last 7+ years moving into product design for complex systems.",
  "Most of the work happens before the screen. I negotiate with legal and compliance, read what a feature really costs the business, and spot the opportunities worth the effort.",
  "The visual craft comes after, and it still matters.",
  "My job doesn't end at the Figma handoff. Products earn trust through predictable behavior, and the gap between design and build is where that gets lost.",
  "Code was always part of how I work. Before AI, it was WordPress, Salesforce and Bootstrap. Today it's React, Next.js and Tailwind, with AI helping me move faster.",
  "The habit stayed the same: build enough to know the design holds up.",
];

export default function About2Page() {
  return (
    <div className="flex flex-col items-center bg-background font-sans">
      <section className="mt-[64px] w-full">
        <WorkCard />
      </section>
      <Container className="mt-[128px]">
        <Grid>
          <div className="col-span-4 flex flex-col gap-sp-1 md:col-span-5 md:col-start-2">
            <p className="text-cap uppercase text-foreground">Background</p>
            <div className="flex flex-col gap-sp-1 text-p text-foreground">
              {paragraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <div className="col-span-4 mt-sp-3 flex flex-col gap-sp-1 md:col-span-6 md:col-start-2 lg:col-span-4 lg:col-start-8 lg:mt-0">
            <p className="text-cap uppercase text-foreground">Experience</p>
            <div className="flex flex-col">
              {experience.map((entry) => (
                <div
                  key={entry.company}
                  className="flex flex-col gap-1 border-t border-zinc-300 py-sp-1 first:border-t-0 first:pt-0"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-p text-foreground">{entry.role}</p>
                    <p className="shrink-0 text-[12px] uppercase text-muted">{entry.period}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-[12px] font-[570] uppercase text-muted">{entry.company}</p>
                    {entry.clients && <ClientAvatars clients={entry.clients} />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Grid>
      </Container>
      <AboutToolbox className="mt-[64px] mb-[128px]" />
      <Footer />
    </div>
  );
}
