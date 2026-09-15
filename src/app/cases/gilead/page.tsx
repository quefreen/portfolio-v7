"use client";

import * as React from "react";
import { Activity, Compass, Target } from "lucide-react";
import { Nav } from "@/components/nav";
import { CaseTitle } from "@/components/case-title";
import { CaseImage } from "@/components/case-image";
import { CaseMeta, type MetaStat } from "@/components/case-meta";
import { CaseBody } from "@/components/case-body";
import { CaseWhiteBand } from "@/components/case-white-band";
import { CaseProblem, type ProblemRow } from "@/components/case-problem";
import { CaseGoal } from "@/components/case-goal";
import { CaseMethod, type MethodBlock } from "@/components/case-method";
import { CaseChallengeBasic } from "@/components/case-challenge-basic";
import { CaseOutcome, type OutcomeStat } from "@/components/case-outcome";
import { CaseLearnings, type Learning } from "@/components/case-learnings";
import { Footer } from "@/components/footer";

const metaStats: MetaStat[] = [
  { label: "Role", value: "Product Designer" },
  { label: "Client", value: "Gilead" },
  { label: "Timeline", value: "2 months" },
];

const problemRows: ProblemRow[] = [
  {
    label: "Discovery",
    headline: "Open interviews with six doctors and a specialist surfaced these core problems.",
    cards: ["Stigma froze people\nbefore a test", "No flow existed\nfor a second user"],
  },
  {
    label: "Business needs",
    headline: "The Gilead-SUS agreement and Brazil's 2030 eradication goal set these priorities.",
    cards: ["More testing,\nmore people treated", "Uneven access\nacross regions"],
  },
];

const strategyPoints: [string, string] = [
  "Design for the emotional\nstate, not the stage",
  "Ship measurable from\nday one, no baseline",
];

const methodBlocks: MethodBlock[] = [
  {
    title: "Ran discovery before assuming who the user was.",
    paragraphs: [
      "I came in designing for the patient. Open interviews with six public health doctors and the specialist who signs Gilead's clinical content surfaced a second critical user: the supporter, standing beside the patient through the process. That user had never had a flow built for them.",
      "The interviews also confirmed the real barrier wasn't information, it was fear. Hepatitis C carried a long history of shame, and the weight of the subject froze people before a test ever entered the conversation.",
    ],
  },
  {
    title: "Built five entry points, not one funnel.",
    paragraphs: [
      "I turned the research into five entry points organized by the emotional state a person arrives in, not by disease stage or channel. Every solution tied back to one of three business goals, and content rules flexed by region and diagnosis stage so the same architecture could hold very different readers.",
      "The system was built modular and reusable, clear enough for the regulated scientific content team to author copy on top of it without me in the room.",
    ],
  },
];

const outcomeStats: OutcomeStat[] = [
  {
    Icon: Compass,
    headline: "5 entry points",
    body: "shipped, organized by the emotional state a person arrives in.",
  },
  {
    Icon: Target,
    headline: "3 business goals",
    body: "every solution on the platform was mapped to.",
  },
  {
    Icon: Activity,
    headline: "Instrumented",
    body: "event taxonomy and funnels per emotional entry, ready to read which state converts from day one.",
  },
];

const learnings: Learning[] = [
  {
    id: "1",
    title: "Don't assume who the user is before you interview",
    body: "I came in designing for the patient. Talking to the doctors who sit across from patients every day surfaced the supporter — a second critical user the brief never mentioned. The research changed who I was designing for, not just what I designed.",
  },
  {
    id: "2",
    title: "Ship a bet in front of the people who carry it, not just their proxies",
    body: "Self-segmentation by feeling was validated through six doctors and a specialist, never the patients themselves. That's a strong assumption to ship untested. Expert proxy tells you the bet is plausible, not that it's true for the person freezing in front of the screen.",
  },
  {
    id: "3",
    title: "Build systems the next team can extend without you",
    body: "The scientific content team had to author regulated copy on top of my structure after I was gone. Making the architecture modular and reusable wasn't polish, it was the only way the system would survive contact with a team I wouldn't be in the room with.",
  },
  {
    id: "4",
    title: "Stay through instrumentation, not just to the handoff",
    body: "I designed the measurement, the event taxonomy, the funnels per emotional entry, and handed off before launch. I never read the numbers I built the system to produce. Next time I'd push to stay through instrumentation and close that loop myself.",
  },
];

export default function GileadCase() {
  const imageBoxRef = React.useRef<HTMLDivElement | null>(null);
  const bandEndRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div className="flex flex-1 flex-col items-center bg-background font-sans">
      <Nav />
      <div className="relative flex w-full flex-col items-center">
        <CaseWhiteBand startRef={imageBoxRef} endRef={bandEndRef} startOffsetRatio={0.5} />
        <CaseTitle>
          Fear arrives long before the search. I designed the platform for the feeling, not the
          funnel.
        </CaseTitle>
        <CaseMeta stats={metaStats} />
        <CaseImage
          src="/gilead-hero.jpg"
          alt="The Gilead Hepatitis C platform"
          boxRef={imageBoxRef}
          colClassName="col-span-4 md:col-span-6 md:col-start-2 lg:col-span-6 lg:col-start-4"
          spacingClassName="mt-sp-3"
        />
        <CaseBody
          eyebrow="Designing for the feeling, not the funnel"
          paragraphs={[
            "Gilead's deal with Brazil's public health system subsidized Hepatitis C treatment: more people testing within criteria meant more people treated, serving public health and the business at once. The real obstacle wasn't awareness. It was stigma — a disease still read as incurable and shameful, in a country too vast and unevenly served for quality information to reach everyone the same way.",
            "Open interviews with six public health doctors and a clinical specialist surfaced a second critical user I hadn't been asked to design for. I built five entry points organized by the emotional state a person arrives in, each tied to one of three business goals, and shipped it instrumented to read from day one which state converts.",
          ]}
        />
        <div ref={bandEndRef} className="h-sp-5 w-full" />
      </div>
      <CaseProblem rows={problemRows} />
      <CaseGoal
        eyebrow="Strategy"
        headline="Two things, agreed before anything was designed."
        points={strategyPoints}
      />
      <CaseMethod blocks={methodBlocks} />
      <CaseChallengeBasic
        headline="Validating a bet on feeling, without the people who'd feel it."
        intro="I worked as the product designer inside a specialized healthcare agency, not in-house at Gilead — no direct contact with patients, no access to the client's business data, no way to request usage numbers after launch. The core bet had to be validated at arm's length."
        cards={[
          {
            title: "The bet",
            content: [
              "Self-segmentation by emotional state, not diagnosis",
              "Five entry points, each tied to a business goal",
              "Content rules that flex by region and stage",
            ],
          },
          {
            title: "The constraint",
            content:
              "No direct line to patients meant the architecture was validated through expert proxy: six public health doctors and a clinical specialist, never the patients who'd actually arrive afraid.",
          },
        ]}
      />
      <CaseOutcome stats={outcomeStats} />
      <CaseLearnings
        learnings={learnings}
        intro="Elegant solutions, hard boxes. Four things this project taught me about designing something elegant inside constraints you can't remove."
      />
      <CaseBody
        eyebrow="In retrospect"
        paragraphs={[
          "Nothing here proves the bet was right — no baseline to inherit, no patient contact, no numbers read after handoff. What shipped was honest about that: a structure instrumented to be proven right or wrong, in the open, by the people who'd actually feel the fear it was built around.",
        ]}
      />
      <div className="h-sp-5 w-full" />
      <Footer />
    </div>
  );
}
