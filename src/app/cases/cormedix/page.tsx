"use client";

import * as React from "react";
import { Anchor, TrendingDown, TrendingUp } from "lucide-react";
import { Nav } from "@/components/nav";
import { Container, Grid } from "@/components/grid";
import { CaseTitle } from "@/components/case-title";
import { CaseImage } from "@/components/case-image";
import { CaseMeta, type MetaStat } from "@/components/case-meta";
import { CaseBody } from "@/components/case-body";
import { CaseSlider } from "@/components/case-slider";
import { CaseWhiteBand } from "@/components/case-white-band";
import { CaseProblem, type ProblemRow } from "@/components/case-problem";
import { CaseGoal } from "@/components/case-goal";
import { CaseMethod, type MethodBlock } from "@/components/case-method";
import { CaseChallengeBasic } from "@/components/case-challenge-basic";
import { AuditTabs } from "@/components/case-cormedix-architecture";
import { CaseOutcome, type OutcomeStat } from "@/components/case-outcome";
import { CaseLearnings, type Learning } from "@/components/case-learnings";
import { Footer } from "@/components/footer";

const metaStats: MetaStat[] = [
  { label: "Role", value: "Product Designer" },
  { label: "Client", value: "CorMedix" },
  { label: "Timeline", value: "6 months" },
];

const problemRows: ProblemRow[] = [
  {
    label: "Discovery",
    headline: "Desk research across 10 listed companies surfaced these core problems.",
    cards: ["Nav mirrored\ndepartments", "Filings dumped,\nno filter"],
  },
  {
    label: "Business needs",
    headline: "An FDA filing and strict healthcare compliance set these priorities.",
    cards: ["Investors buried\nin clicks", "Legal wanted\ndownloads blocked"],
  },
];

const strategyPoints: [string, string] = [
  "Serve investors and journalists\nfrom one structure",
  "Move Legal and IR with\nprecedent, not opinion",
];

const methodBlocks: MethodBlock[] = [
  {
    title: "Read ten competitors before drawing anything.",
    paragraphs: [
      "I anchored the work in desk research before proposing a single screen. I analyzed 10 listed companies: the five largest on the Nasdaq as a baseline for recognized IR practice, five from health and pharma for domain norms. The point was to argue from precedent rather than taste, which mattered later with Legal too.",
      "9 of 10 portals followed the same navigation model; breaking it would only cost users. 7 of 10 let people filter SEC filings by type and year, where CorMedix dumped a long list with the year barely visible. Only 4 of 10 ran the portal as a live channel. Those gaps became the brief.",
    ],
  },
  {
    title: "Organized by task, not by department.",
    paragraphs: [
      "The legacy structure mirrored internal areas (Company, Partnering, and so on), which forced backtracking and pushed people to external search. I replaced it with a structure organized around what the visitor came to do, not which department owned the content.",
      "Legal's instinct was to block asset downloads to prevent misuse. Blocking degrades the experience and pushes people back to Google, which is how the wrong logo ends up published in the first place. I proposed the opposite: open downloads with a clear disclaimer and correct file names. It protected the brand by making the right asset the easy one to grab.",
    ],
  },
];

const outcomeStats: OutcomeStat[] = [
  {
    Icon: TrendingDown,
    headline: "−63%",
    body: "avg. completion time across all tasks in the comparative prototype test (64s → 24s).",
  },
  {
    Icon: TrendingUp,
    headline: "+30pp",
    body: "task success rate, legacy vs. proposed architecture (63% → 93%).",
  },
  {
    Icon: Anchor,
    headline: "Still standing",
    body: "months later the homepage evolved around new campaigns, and the architecture underneath never had to change.",
  },
];

const learnings: Learning[] = [
  {
    id: "1",
    title: "One structure can serve opposite readers",
    body: "Investors wanted speed and researchers wanted depth, so the split looked like it needed two sites. Task-based architecture, with bridges between product and evidence, let one structure serve both. The comparative test confirmed that call rather than asserting it.",
  },
  {
    id: "2",
    title: "Move risk-averse stakeholders with precedent, not opinion",
    body: "Legal and IR didn't need a better-looking argument, they needed proof the market already worked this way. Bringing them into the research early turned compliance from a blocker into a shared standard. The download decision made the case: I protected the brand by opening access, not restricting it.",
  },
  {
    id: "3",
    title: "Rank scope against the business's stage, not a competitor's checklist",
    body: "Cutting the multimedia layer for events and presentations was right because the value didn't justify the cost yet, not because it was hard to build. Sequencing discovery and execution kept a sustainable pace across six months.",
  },
  {
    id: "4",
    title: "Say a number came from a prototype test",
    body: "The numbers are strong, and they're prototype test results. Saying that plainly is what makes them credible, and it's the standard I now hold every measured claim to.",
  },
];

export default function CormedixCase() {
  const imageBoxRef = React.useRef<HTMLDivElement | null>(null);
  const bandEndRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div className="flex flex-1 flex-col items-center bg-background font-sans">
      <Nav />
      <div className="relative flex w-full flex-col items-center">
        <CaseWhiteBand startRef={imageBoxRef} endRef={bandEndRef} startOffsetRatio={0.5} />
        <CaseTitle>
          Making one map serve two readers who want opposite things. Without breaking compliance,
          or the team that has to run it.
        </CaseTitle>
        <CaseMeta stats={metaStats} />
        <CaseImage
          src="/cor_01.png"
          alt="The redesigned CorMedix investor relations site"
          boxRef={imageBoxRef}
          colClassName="col-span-4 md:col-span-8 lg:col-span-10 lg:col-start-2"
          spacingClassName="mt-sp-3"
          objectPosition="top"
          framePadding="pt-sp-3 px-sp-3"
          background="bg-white"
          shadow="shadow-[0_2px_6px_rgba(23,23,23,0.018),0_20px_48px_-8px_rgba(23,23,23,0.03),0_56px_96px_-16px_rgba(23,23,23,0.024)]"
        />
        <CaseBody
          eyebrow="Saving your time"
          paragraphs={[
            "CorMedix's site turned into a liability the moment it mattered most: while the company filed its first product with the FDA. Investors clicked too many times to reach filings. Journalists found evidence and press kits only by way of Google. I replaced a structure organized by department with one organized by what each visitor came to do, grounded in research across 10 listed companies.",
          ]}
        />
        <Container className="mt-sp-3">
          <Grid>
            <div className="relative col-span-4 md:col-span-8 lg:col-span-12">
              <AuditTabs />
            </div>
          </Grid>
        </Container>
        <CaseSlider
          images={["/corm1.jpg", "/corm2.jpg", "/corm3.jpg", "/comr4.jpg"]}
          altPrefix="CorMedix case screen"
          spacingClassName="mt-sp-3"
        />
        <div ref={bandEndRef} className="h-sp-5 w-full" />
      </div>
      <CaseChallengeBasic
        headline="One map couldn't serve opposite needs."
        intro="The two main audiences pulled in different directions, and the same architecture had to serve both without compromising either."
        cards={[
          {
            title: "Two readers",
            content: [
              "Investors and analysts decide on a position fast, from a financial signal",
              "Researchers and journalists build to publish and need depth of material",
            ],
          },
          {
            title: "Bridging without compromise",
            content:
              "A fast decision maker punished by depth abandons the task, and a careful validator handed only speed stops trusting the site. Designing one map that respected both was the spine of the project, and the thing I measured at the end.",
          },
        ]}
      />
      <CaseProblem rows={problemRows} />
      <CaseGoal
        eyebrow="Strategy"
        headline="Two things, agreed before anything was designed."
        points={strategyPoints}
      />
      <CaseMethod blocks={methodBlocks} />

      {/* Legacy vs redesign — a comparison this case earns, task completion time is the whole story. */}
      <Container className="mt-sp-4">
        <Grid className="items-start">
          <div className="col-span-4 flex flex-col items-start gap-2 md:col-span-4 lg:col-span-5 lg:col-start-2">
            <p className="text-cap uppercase text-muted">Before</p>
            <div className="relative h-[420px] w-full overflow-hidden bg-zinc-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cormedix-before.jpg"
                alt="The legacy CorMedix investor relations navigation"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="col-span-4 mt-sp-3 flex flex-col items-start gap-2 md:col-span-4 md:mt-0 lg:col-span-5">
            <p className="text-cap uppercase text-muted">After</p>
            <div className="relative h-[420px] w-full overflow-hidden bg-zinc-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/cormedix-after.jpg"
                alt="The redesigned CorMedix investor relations homepage"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </Grid>
      </Container>

      <CaseOutcome stats={outcomeStats} />
      <CaseLearnings
        learnings={learnings}
        intro="Elegant solutions, hard boxes. Four things this project taught me about designing something elegant inside constraints you can't remove."
      />
      <div className="h-sp-5 w-full" />
      <Footer />
    </div>
  );
}
