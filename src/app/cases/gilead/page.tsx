"use client";

import * as React from "react";
import { Compass, Target } from "lucide-react";
import { CaseTitle } from "@/components/case-title";
import { CaseMeta, type MetaStat } from "@/components/case-meta";
import { CaseBody } from "@/components/case-body";
import { CaseInfographic, type InfographicItem, type SolutionItem } from "@/components/case-infographic";
import { Container, Grid } from "@/components/grid";
import { CornerMasks } from "@/components/ui/corner-masks";
import { CaseSlider } from "@/components/case-slider";
import { CaseWhiteBand } from "@/components/case-white-band";
import { CaseChallengeBasic } from "@/components/case-challenge-basic";
import { CaseWhatIDid, type WhatIDidItem } from "@/components/case-what-i-did";
import { CaseOutcome, type OutcomeStat } from "@/components/case-outcome";
import { CaseLearnings, type Learning } from "@/components/case-learnings";
import { Footer } from "@/components/footer";

const solutions: SolutionItem[] = [
  {
    title: "Liver check-up",
    goals: [1],
    sources: [
      {
        quote:
          "People get a heart check-up, a gynecology check-up... nobody ever thinks about the liver. And it's such a cheap test.",
        tags: ["interview"],
      },
    ],
  },
  {
    title: "Interactive map",
    goals: [1],
    sources: [
      {
        quote: "This came down from the stakeholder — the feature was already on their radar from the very start.",
        tags: ["stakeholder"],
      },
    ],
  },
  {
    title: "At-risk group quiz",
    goals: [2],
    sources: [
      { quote: "How might we emotionally prepare the user or patient?", tags: ["research", "motivation"] },
      { quote: "How might we approach the topic gently?", tags: ["interview", "motivation"] },
      { quote: "How might we talk about symptoms without causing panic?", tags: ["motivation", "interview"] },
      {
        quote: "How might we get people in at-risk groups to ask their doctors questions?",
        tags: ["motivation", "interview"],
      },
    ],
  },
  {
    title: "FAQ with help from doctors",
    goals: [2, 3],
    sources: [
      { quote: "How might we take part in the doctor-patient conversation?", tags: ["interview", "motivation"] },
      { quote: "How might we become a go-to source on this topic?", tags: ["interview", "motivation"] },
      { quote: "How might we reach the at-risk group more effectively?", tags: ["interview", "motivation"] },
      {
        quote: "I recommend patients get informed through reliable, verified sources.",
        tags: ["interview", "motivation"],
      },
    ],
  },
  {
    title: "Myths and facts about Hepatitis C",
    goals: [2, 3],
    sources: [
      {
        quote: "How might we make people see this diagnosis as quick, convenient, and low-impact on their daily life?",
        tags: ["interview", "motivation"],
      },
      {
        quote: "How might we help doctors and patients talk about symptoms and treatment without causing panic?",
        tags: ["interview", "motivation"],
      },
      {
        quote: "How might we ease fear and show empathy for the patient and their family, before and after a diagnosis?",
        tags: ["interview", "motivation"],
      },
      {
        quote: "How might we prevent isolation by clarifying what a positive result actually means?",
        tags: ["interview", "motivation"],
      },
    ],
  },
];

const infographicItems: InfographicItem[] = [
  { label: "Challenge", value: "Eradicate Hepatitis C\nin Brazil by 2030", span: 12 },
  {
    label: "Business goals",
    span: 12,
    values: [
      "Help users find tests, doctors, and treatment.",
      "Reassure patients with a suspected or confirmed diagnosis.",
      "Clarify the main questions that might keep patients from continuing treatment.",
    ],
  },
  { label: "Solutions", span: 12, solutions },
];

const metaStats: MetaStat[] = [
  { label: "Role", value: "Product Designer" },
  { label: "Client", value: "Gilead" },
  { label: "Method", value: "Double Diamond" },
  { label: "Base", value: "143 stickies, Mural board" },
];

const whatIDidItems: WhatIDidItem[] = [
  {
    title: "Mapped the journey through the people who see it firsthand.",
    paragraphs: [
      "I ran discovery through desk research, benchmarking, a survey, and interviews with health professionals across the public system, structuring each conversation to build trust before asking about something private. It landed on a board of 143 stickies.",
    ],
  },
  {
    title: "Organized users by emotional state, not demographics.",
    paragraphs: [
      "Five archetypes carried the journey: the Avoidant person before testing, the Anxious one waiting on results, the Shocked one facing a positive diagnosis, the Uncertain one mid-treatment, and the Caregiver supporting someone through it. Each one had its own blocker, its own need, and its own signal that something had shifted.",
    ],
  },
  {
    title: "Traced every idea back to where it came from.",
    paragraphs: [
      "The affinity map grouped the research into nine territories. Each one turned into \"how might we\" questions, and the highest-voted questions became five concrete solutions, with a visible line back to a real research theme.",
    ],
  },
  {
    title: "Grouped the ideas under three business goals.",
    paragraphs: [
      "A liver check-up campaign, an interactive map, an at-risk group quiz, a doctor-backed FAQ, and a myths-and-facts piece — five solutions, each mapped to one of three business goals: helping people find tests and treatment, reassuring them through a suspected or confirmed diagnosis, and clearing the questions that keep patients from continuing.",
    ],
  },
  {
    title: "Built the Day-1 measurement before asking anyone to build the product.",
    paragraphs: [
      "A real outcome takes months to show up, so I defined a behavioral signal, a capture method, and an emotional proxy for every idea, tied to one North Star (how many at-risk people actually get tested) and guardrails against panic or backlash in sensitive content.",
    ],
  },
];

const outcomeStats: OutcomeStat[] = [
  {
    Icon: Compass,
    headline: "9 territories, 5 solutions",
    body: "no idea came from a hunch. Each one traces back to something a real person said.",
  },
  {
    Icon: Target,
    headline: "3 business goals",
    body: "each solution answers a real need, whether that's finding care, feeling reassured, or getting unstuck.",
  },
];

const learnings: Learning[] = [
  {
    id: "1",
    title: "Content is a product, not decoration.",
    body: "Every piece exists to move one specific feeling toward one specific action, and every action needed its own measurable signal from day one. That discipline shaped the whole system, not just the launch plan.",
  },
  {
    id: "2",
    title: "Read the seam the data already drew.",
    body: "The affinity map surfaced nine territories on its own. I didn't invent a taxonomy, I followed the one 143 stickies already pointed to, then held every idea accountable to where it came from.",
  },
  {
    id: "4",
    title: "A North Star only works with a baseline.",
    body: "Before launch, every Day-1 event needs a baseline recorded first, or \"day one results\" has nothing to compare against. I built that requirement into the measurement plan from the start.",
  },
];

export default function GileadCase() {
  const imageBoxRef = React.useRef<HTMLDivElement | null>(null);
  const bandEndRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div className="flex flex-1 flex-col items-center bg-background font-sans">
      <div className="relative flex w-full flex-col items-center">
        <CaseWhiteBand startRef={imageBoxRef} endRef={bandEndRef} startOffsetRatio={0.5} />
        <CaseTitle lgColSpan={11}>
          Talking to users to help eradicate Hepatitis C by 2030. Left Legal and Content a 0-1
          plan to build from.
        </CaseTitle>
        <CaseMeta stats={metaStats} />
        <CaseSlider
          boxRef={imageBoxRef}
          spacingClassName="mt-sp-3"
          images={["/hep01.jpg"]}
          staticFrame
          objectPosition="top"
        />
        <CaseBody
          eyebrow="Saving your time"
          layout="split"
          columns={[
            [
              "Gilead treats Hepatitis C in Brazil, where the public health system already covers the rapid test and the antiviral treatment for free. The problem isn't the medicine: most people in the at-risk group don't know they're at risk, and the ones who do freeze in front of a test out of fear, stigma, or bad information.",
              "Instead of segmenting by demographics, I organized the research and the product around the emotional state a person is in at each stage, five states running from denial before testing to the anxiety of a caregiver who doesn't know how to help.",
              "I traced every idea back to its research origin and grouped five resulting solutions under three business goals: finding tests and treatment, reassurance through diagnosis, and clearing the questions that stall treatment. Each one came with a Day-1 behavioral signal, so the team could read what was working before any clinical outcome was even possible to measure.",
            ],
          ]}
        />
        <CaseInfographic items={infographicItems} />
        <Container className="mt-sp-4" fluid>
          <Grid className="items-start">
            <div className="relative col-span-4 aspect-[347/240] md:col-span-8 lg:col-span-4">
              <div className="absolute inset-0 overflow-hidden bg-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gil01.jpg" alt="Gilead case screen" className="absolute inset-0 h-full w-full object-cover" />
                <CornerMasks fill="#fafaf8" />
              </div>
            </div>
            <div className="relative col-span-4 aspect-[347/240] md:col-span-8 lg:col-span-4">
              <div className="absolute inset-0 overflow-hidden bg-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gil02.jpg" alt="Gilead case screen" className="absolute inset-0 h-full w-full object-cover" />
                <CornerMasks fill="#fafaf8" />
              </div>
            </div>
            <div className="relative col-span-4 aspect-[347/240] md:col-span-8 lg:col-span-4">
              <div className="absolute inset-0 overflow-hidden bg-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/gil03.jpg" alt="Gilead case screen" className="absolute inset-0 h-full w-full object-cover" />
                <CornerMasks fill="#fafaf8" />
              </div>
            </div>
          </Grid>
        </Container>
        <div ref={bandEndRef} className="h-sp-5 w-full" />
      </div>
      <CaseChallengeBasic
        headline="The barrier wasn't the disease. It was fear."
        intro={[
          "Hepatitis C is curable, and the test and treatment are free through the public system. But the disease is silent, and the obstacle sits where the clinic can't reach it: people who don't know they're at risk, and people who do but freeze anyway, out of fear, stigma, or bad information.",
          "One line from an interview stuck with me: everyone thinks to check their heart or their eyes, but nobody thinks to check their liver, even though that test is cheap and can save lives. Making that check-up feel as ordinary as any other became the real design problem.",
        ]}
      />
      <CaseOutcome stats={outcomeStats} />
      <CaseWhatIDid items={whatIDidItems} />
      <CaseLearnings learnings={learnings} intro="" fullWidth showFirstArrow={false} firstTitleAccent columns={3} />
      <div className="h-sp-5 w-full" />
      <Footer />
    </div>
  );
}
