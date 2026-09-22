"use client";

import * as React from "react";
import { Container, Grid } from "@/components/grid";
import { CaseTitle } from "@/components/case-title";
import { CaseSlider } from "@/components/case-slider";
import { CaseMeta, type MetaStat } from "@/components/case-meta";
import { CaseBody } from "@/components/case-body";
import { CaseWhiteBand } from "@/components/case-white-band";
import { CaseChallenge } from "@/components/case-challenge";
import { CaseWhatIDid, type WhatIDidItem } from "@/components/case-what-i-did";
import { CaseOutcome, type OutcomeStat } from "@/components/case-outcome";
import { CaseLearnings, type Learning } from "@/components/case-learnings";
import { Footer } from "@/components/footer";
import { Files, RefreshCcw, TrendingDown } from "lucide-react";
import { CornerMasks } from "@/components/ui/corner-masks";

const metaStats: MetaStat[] = [
  { label: "Role", value: "Product Designer" },
  { label: "Client", value: "Merck" },
  { label: "Timeline", value: "6 months" },
  { label: "Team", value: "6 months" },
];

const whatIDidItems: WhatIDidItem[] = [
  {
    title: "Dissected the journeys before proposing anything.",
    paragraphs: [
      "I recorded usage sessions across the system's main processes and walked the journeys looking for the touchpoints where people stalled, made mistakes or gave up. The exam request came out worst by a distance, and it was the one I mapped decision by decision.",
      "I did not take stakeholders a proposal. I took them what I had found: where it hurt, where it did not, and what it cost to get something wrong near the end.",
      "I framed it as cognitive load, through Hick and Miller, because that was the argument that survives a room where nobody works in design. Decision time grows with every option, and working memory holds seven items or so, not 70+. They reached the conclusion themselves, which is the only way a reframe holds when the person who paid for the brief is in the room.",
    ],
  },
  {
    title: "Cut the form where the content already divided.",
    paragraphs: [
      "I did not choose the number three. The 70+ fields already formed three clinical sections, and medical content cannot be cut mid-section without losing meaning. A dosage field separated from the exam that justifies it becomes a data entry error, not a simplification.",
      "Reading the seam that was already there beat any split I could have invented. The 70+ field screen became blocks of around 22.",
    ],
  },
  {
    title: "Let a request exist half finished.",
    paragraphs: [
      "This is the change that fixed the original pain, and it is not about steps. Before, a request either existed or it did not: submitted, or lost. I made partial completion a legitimate state of the system, held against the request itself, and added an incomplete marker in the request list so that state was visible to the person filling it in and to the person chasing it.",
      "An error near the end now cost a block instead of a form, and interrupted work became a queue item rather than a write off. None of it needed new backend. The ability to hold a pending request already existed in the legacy system and had never been surfaced in the interface.",
    ],
  },
  {
    title: "Tested with the group most likely to reject it.",
    paragraphs: [
      "I built a whitelabel version of the flow, no brand and no product context, to isolate cognitive load as the only variable. In healthcare a designer does not speak to patients, so I took it to the PO and to customer service. I chose customer service deliberately. They run the system every day, and they were the group with the best chance of rejecting what I was about to ship.",
      "They rejected it. They did not need steps at all. Every one of them was a toll on a task their hands already knew by heart. The split that rescued a doctor filing five requests a week punished the people filing fifty a day, and those were the people touching the system most. The mistake was not in the execution, it was in the premise. I had treated load as though it meant the same thing to everyone.",
    ],
  },
  {
    title: "Matched depth to fluency rather than to the form.",
    paragraphs: [
      "Steps stayed on the external, infrequent journeys, where nobody has the form memorised. Heavy users kept a single screen, now with progressive disclosure, so fields appear as earlier answers make them relevant. Lower visible load, without the page to page toll.",
      "One product, two rhythms.",
    ],
  },
  {
    title: "Used MUI as the field reference to free up engineering.",
    paragraphs: [
      "Material UI is heavily documented and close to the design system Merck already ran in its CMS. Even without React in the delivery, it spared me drawing fields from scratch and gave engineering a track running alongside mine. They worked through field states while I worked through journeys, instead of waiting for my design to close.",
    ],
  },
];

const outcomeStats: OutcomeStat[] = [
  {
    Icon: TrendingDown,
    headline: "−60% median",
    body: "fields per screen at any one time, down from a 70+-field request split into three steps of ~22.",
  },
  {
    Icon: Files,
    headline: "134 pages",
    body: "shipped in a single rollout, with no line of backend changed.",
  },
  {
    Icon: RefreshCcw,
    headline: "They came back",
    body: "Merck brought further legacy systems in for the same treatment.",
  },
];

const learnings: Learning[] = [
  {
    id: "1",
    title: "Cognitive load isn't universal",
    body: "I first rolled steps out across every journey. Power users felt punished, rightly. An extra step protects someone filing five requests a week and charges a toll to someone filing fifty a day.",
  },
  {
    id: "2",
    title: "Test with the people who can knock it down",
    body: "I chose the group most likely to reject my thinking. The wrong premise died before it became product; validating with people inclined to agree would have shipped it anyway.",
  },
  {
    id: "3",
    title: "Sell the diagnosis, not the redesign",
    body: "The client asked for a reskin. I arrived with what the journeys showed instead, and the fix fit inside work engineering was already doing. A diagnosis with no route to delivery is just disagreement.",
  },
];

export default function MsdCase() {
  const imageBoxRef = React.useRef<HTMLDivElement | null>(null);
  const bandEndRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div className="flex flex-1 flex-col items-center bg-background font-sans">
      <div className="relative flex w-full flex-col items-center">
        <CaseWhiteBand startRef={imageBoxRef} endRef={bandEndRef} startOffsetRatio={0.5} />
        <CaseTitle lgColSpan={11}>
          Finding where journeys actually hurt, and fixing them there. Without changing a line of
          backend code.
        </CaseTitle>
        <CaseMeta stats={metaStats} />
        <CaseSlider
          boxRef={imageBoxRef}
          spacingClassName="mt-sp-3"
          images={["/merck01.jpg"]}
          staticFrame
          naturalAspect
        />
        <Container className="mt-sp-3">
          <Grid className="items-start">
            <div className="relative col-span-4 aspect-[347/240] md:col-span-8 lg:col-span-8">
              <div className="absolute inset-0 overflow-hidden bg-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/merck02.jpg" alt="Merck case screen" className="absolute inset-0 h-full w-full object-cover" />
                <CornerMasks fill="#fafaf8" />
              </div>
            </div>
            <div className="relative col-span-4 aspect-[347/240] md:col-span-8 lg:col-span-4">
              <div className="absolute inset-0 overflow-hidden bg-white p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/merckflow.png" alt="Merck case screen" className="h-full w-full object-cover" />
                <CornerMasks fill="#fafaf8" />
              </div>
            </div>
          </Grid>
        </Container>
        <CaseBody
          eyebrow="Saving your time"
          layout="split"
          columns={[
            [
              "In a legacy system, late validation errors in long clinical forms caused full data loss, driving rework, support tickets, and training dependency.",
            ],
            [
              "I segmented the forms by each user role's tasks, added draft persistence, and calibrated flow depth by usage frequency.",
              "Shipped in a single release with zero backend changes, leading Merck to extend the engagement to other legacy systems.",
            ],
          ]}
        />
        <Container className="mt-sp-4">
          <Grid className="items-start">
            <div className="relative col-span-4 aspect-[347/240] md:col-span-8 lg:col-span-6">
              <div className="absolute inset-0 overflow-hidden bg-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/merck03.jpg" alt="Merck case screen" className="absolute inset-0 h-full w-full object-fill" />
                <CornerMasks fill="#fafaf8" />
              </div>
            </div>
            <div className="relative col-span-4 aspect-[347/240] md:col-span-8 lg:col-span-6">
              <div className="absolute inset-0 overflow-hidden bg-zinc-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/merck04.jpg" alt="Merck case screen" className="absolute inset-0 h-full w-full object-fill" />
                <CornerMasks fill="#fafaf8" />
              </div>
            </div>
          </Grid>
        </Container>
        {/* margin the white band extends past the text before it ends */}
        <div ref={bandEndRef} className="h-sp-5 w-full" />
      </div>
      {/* outside the relative wrapper above — this section sits after the
          white band ends (right after the case body text), back on the
          plain page bg */}
      <CaseChallenge />
      <CaseOutcome stats={outcomeStats} hideIcons />
      <CaseWhatIDid items={whatIDidItems} />
      <CaseLearnings
        learnings={learnings}
        intro="Three things this project taught me about designing something elegant inside constraints you can't remove."
        columns={3}
        showFirstArrow={false}
        fullWidth
        firstTitleAccent
      />
      <div className="h-sp-5 w-full" />
      <Footer />
    </div>
  );
}
