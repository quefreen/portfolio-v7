"use client";

import * as React from "react";
import { Nav } from "@/components/nav";
import { Container, Grid } from "@/components/grid";
import { BrowserFrame } from "@/components/ui/browser-frame";
import { CaseTitle } from "@/components/case-title";
import { CaseSlider } from "@/components/case-slider";
import { CaseMeta, type MetaStat } from "@/components/case-meta";
import { CaseBody } from "@/components/case-body";
import { CaseWhiteBand } from "@/components/case-white-band";
import { CaseProblem, type ProblemRow } from "@/components/case-problem";
import { CaseChallenge } from "@/components/case-challenge";
import { CaseGoal } from "@/components/case-goal";
import { CaseWhatIDid } from "@/components/case-what-i-did";
import { CaseOutcome, type OutcomeStat } from "@/components/case-outcome";
import { CaseLearnings, type Learning } from "@/components/case-learnings";
import { Footer } from "@/components/footer";
import { Files, RefreshCcw, TrendingDown } from "lucide-react";

const metaStats: MetaStat[] = [
  { label: "Role", value: "Product Designer" },
  { label: "Client", value: "MSD" },
  { label: "Timeline", value: "6 months" },
  { label: "Team", value: "6 months" },
];

const problemRows: ProblemRow[] = [
  {
    label: "User needs",
    headline: "Six hours of session recordings surfaced these core problems.",
    cards: ["60+ fields,\none page", "One error,\neverything lost"],
  },
  {
    label: "Business needs",
    headline: "A direct client request and an internal audit set these priorities.",
    cards: ["No mobile\nsupport", "Support stuck\ntraining users"],
  },
];

const goalPoints: [string, string] = [
  "Find where the friction\nactually sat",
  "Ship inside the system\nthat already existed",
];

const outcomeStats: OutcomeStat[] = [
  {
    Icon: TrendingDown,
    headline: "−60% median",
    body: "fields per screen at any one time, down from a 70-field request split into three steps of ~22.",
  },
  {
    Icon: Files,
    headline: "134 pages",
    body: "shipped in a single rollout, with no line of backend changed.",
  },
  {
    Icon: RefreshCcw,
    headline: "They came back",
    body: "MSD brought further legacy systems in for the same treatment.",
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
  {
    id: "4",
    title: "Read the seams the content already has",
    body: "I didn't impose a number of steps. The material formed natural sectors, and medical content can't be cut mid-section without breaking meaning. Reading the existing seams beat inventing my own.",
  },
];

export default function MsdCase() {
  const imageBoxRef = React.useRef<HTMLDivElement | null>(null);
  const secondImageRef = React.useRef<HTMLDivElement | null>(null);
  const bandEndRef = React.useRef<HTMLDivElement | null>(null);

  return (
    <div className="flex flex-1 flex-col items-center bg-background font-sans">
      <Nav />
      <div className="relative flex w-full flex-col items-center">
        <CaseWhiteBand startRef={imageBoxRef} endRef={bandEndRef} startOffsetRatio={0.5} />
        <CaseTitle>
          Finding where journeys actually hurt, and fixing them there. Without changing a line of
          backend code.
        </CaseTitle>
        <CaseMeta stats={metaStats} />
        <CaseSlider boxRef={imageBoxRef} spacingClassName="mt-sp-3" staticFrame />
        <CaseBody
          eyebrow="Saving your time"
          layout="split"
          columns={[
            [
              "The platform behind the exam request was already **eight years old**, patched around more than rebuilt.",
              "A mistake near the end of an exam request **wiped everything typed before it**. People retyped, called support, and asked for formal training just to get through one screen.",
              "I cut the form along the clinical sections it already had, and let a half-finished request exist as **a state the system could hold**.",
            ],
            [
              "The heaviest users then showed me the steps were taxing them, so depth was **matched to how often each group actually works**.",
              "The platform shipped in a single rollout, **without a line of backend code**, and MSD came back with more legacy systems.",
            ],
          ]}
        />
        <Container ref={secondImageRef} className="mt-sp-3">
          <Grid className="items-start">
            <div className="relative col-span-4 md:col-span-8 lg:col-span-12">
              <BrowserFrame
                src="/pd-point-test.html"
                title="PD Point, the redesigned exam request, running"
                url="pdpoint.msd.com/exam-request"
              />
            </div>
          </Grid>
        </Container>
        <CaseSlider spacingClassName="mt-sp-3" />
        {/* margin the white band extends past the second image before it ends */}
        <div ref={bandEndRef} className="h-sp-5 w-full" />
      </div>
      {/* outside the relative wrapper above — this section sits after the
          white band ends (at the second image), back on the plain page bg */}
      <CaseChallenge />
      <CaseProblem rows={problemRows} />
      <CaseGoal points={goalPoints} />
      <CaseWhatIDid />
      <CaseOutcome stats={outcomeStats} />
      <CaseLearnings learnings={learnings} />
      <div className="h-sp-5 w-full" />
      <Footer />
    </div>
  );
}
