import { Container, Grid } from "./grid";
import { noWidow } from "@/lib/utils";

export type ExperienceEntry = {
  company: string;
  role: string;
  period: string;
  clients?: string[];
  description?: string;
  highlights?: string[];
};

const experience: ExperienceEntry[] = [
  {
    company: "Competitive Edge",
    role: "Senior Product Designer",
    period: "2022 — Present",
    clients: ["MSD", "P&G", "AstraZeneca", "Danone"],
    highlights: [
      "Direct all UX initiatives for global enterprise accounts, from scoping and technical ticketing to research and architecture.",
      "Reverse-engineered fragmented Salesforce Lightning platforms into a unified, EU-approved Design System that scaled across LATAM teams.",
      "Built an automated Figma-to-HTML email system that cut junior developer workload by 50%.",
      "Act as the bridge between design and engineering across legacy CMS, Veeva, and Salesforce environments.",
    ],
  },
  {
    company: "IPG Health",
    role: "Product Designer",
    period: "2020 — 2022",
    clients: ["Gilead", "Nestlé", "BMS", "Bayer"],
    highlights: [
      "Shipped digital products, websites, and Veeva CLM platforms at high volume for global pharma and enterprise clients.",
      'Created a "Veeva Interaction Framework" that turned UI/UX capabilities into an animated guide.',
      "Pioneered the agency's first 3D-integrated Visual Aid, owning modeling, texturing, animation, and rendering.",
    ],
  },
  {
    company: "Tugarê",
    role: "UI Designer (Founding Digital Role)",
    period: "2019 — 2020",
    clients: ["Zoetis", "Takeda", "Libbs"],
    description:
      "Led the agency's move into digital products as its first dedicated UI Designer, owning all website and application architecture. I designed tools for healthcare professionals and built the company's first UI component libraries and design guidelines.",
  },
  {
    company: "FSB Comunicação",
    role: "Art Director (Innovation Team)",
    period: "2018 — 2019",
    clients: ["iFood", "Heineken", "B3"],
    description:
      "Led creative concepts inside the Innovation Team for top-tier clients. I designed and ran a company-wide workshop across 5 branches, teaching teams to turn emerging technologies into campaign mechanics.",
  },
  {
    company: "Jawa Agência",
    role: "Art Director",
    period: "2016 — 2018",
    clients: ["HBO", "ESPN", "Fanatee"],
    description:
      "Directed creative concepts for internal marketing and sales-enablement campaigns. I designed motion-driven social assets that emulated interactive gameplay to support user acquisition.",
  },
  {
    company: "Multiple Agencies & Studios",
    role: "Art Direction & Visual Foundation",
    period: "2008 — 2016",
    description:
      "Built my design foundation over 8 years, from Production Artist to Art Director. Designing high-fidelity packaging under the rigid constraints of physical printing taught me the pixel-perfect discipline and typographic rigor I apply to digital products today.",
  },
];

export function AboutExperience() {
  return (
    <Container className="mt-sp-5">
      <Grid>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <p className="w-full text-cap uppercase text-foreground">Experience</p>
          <div className="flex w-full flex-col">
            {experience.map((entry) => (
              <div
                key={entry.company}
                className="flex w-full flex-col items-start gap-sp-2 border-t border-zinc-300 py-sp-3 first:border-t-0 first:pt-0 md:flex-row"
              >
                <div className="flex w-full flex-col items-start gap-1 md:w-[280px] md:shrink-0">
                  <p className="text-h3 text-foreground">{entry.company}</p>
                  <p className="text-p text-muted">{entry.role}</p>
                  <p className="text-cap uppercase text-muted">{entry.period}</p>
                  {entry.clients && (
                    <div className="mt-sp-1 flex flex-wrap gap-2">
                      {entry.clients.map((client) => (
                        <span
                          key={client}
                          className="rounded bg-zinc-100 px-2 py-1 text-cap text-muted"
                        >
                          {client}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex w-full flex-1 flex-col gap-2">
                  {entry.description && (
                    <p className="text-p text-foreground">{noWidow(entry.description)}</p>
                  )}
                  {entry.highlights && (
                    <div className="flex flex-col gap-2">
                      {entry.highlights.map((line) => (
                        <p key={line} className="text-p text-foreground">
                          {noWidow(line)}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Grid>
    </Container>
  );
}
