import { Repeat, Users } from "lucide-react";
import { Container, Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";
import { noWidow } from "@/lib/utils";

type Archetype = {
  name: string;
  who: string;
  volume: string;
  accent: string;
  note: string;
  verdict: string;
};

const archetypes: Archetype[] = [
  {
    name: "Occasional",
    who: "Doctor",
    volume: "1–5 exams / week",
    accent: "#2563eb",
    note: "Infrequent use.\nNeeds guardrails, not speed.",
    verdict: "Split into steps",
  },
  {
    name: "Variety",
    who: "Clinic · Lab tech",
    volume: "5–10 exams / day",
    accent: "#0d9488",
    note: "Constant context switching\nacross many forms.",
    verdict: "Steps + consistency",
  },
  {
    name: "Heavy",
    who: "Logistics · Call center",
    volume: "25–50 repetitions / day",
    accent: "#7c3aed",
    note: "Same form, all day.\nThey know it by heart.",
    verdict: "Single tuned screen",
  },
];

const tensions = [
  {
    Icon: Users,
    title: "Novice vs Expert",
    body: "The same split that frees the occasional doctor slows down the fast operator. “Fewer fields per screen” only helps people who suffer the full screen.",
  },
  {
    Icon: Repeat,
    title: "Muscle Memory",
    body: "Someone who runs the same form hundreds of times a day doesn’t read it anymore. Their hands know it by heart. For them, every extra step is a toll.",
  },
];

/** White ring on the track — the cut-out centre lets the track color show through. */
function TrackDot() {
  return <div className="h-[22px] w-[22px] shrink-0 rounded-full border-8 border-background" />;
}

export function CaseChallenge() {
  return (
    <section className="w-full bg-background">
      <Container className="mt-sp-5">
        <Grid>
          {/* Heading — caption (span 4) + title/paragraph stacked (span 8),
              one row. `relative` on each item isn't load-bearing here
              (this section sits outside CaseWhiteBand's wrapper) but kept
              for consistency with that pattern. */}
          <p className="relative col-span-4 text-cap uppercase text-foreground">The biggest challenge</p>
          <div className="relative col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-8 lg:col-start-5">
            <h2 className="text-h3 text-foreground">
              {noWidow("One solution couldn't serve everyone.")}
            </h2>
            <p className="text-p text-foreground">
              {noWidow(
                "Testing before launch revealed it: the same layout that freed one user slowed another to a crawl. Optimizing for the average meant failing at both ends."
              )}
            </p>
          </div>
        </Grid>
      </Container>

      {/* Separate Container/Grid per row (not one shared Grid) — the
          96px gap between logical row-blocks then comes purely from
          mt-sp-4, instead of compounding with the Grid's own row-gap
          (gap-4/gap-gutter) if these stayed items of the same grid. */}
      <Container className="mt-sp-4">
        <Grid>
          {/* Why the split cuts both ways — each card its own column,
              below the caption/title/content row: card 1 aligned under
              the middle (title) column, card 2 to its right. */}
          {tensions.map(({ title, body }, i) => (
            <div
              key={title}
              className={`relative col-span-4 flex flex-col items-start gap-sp-2 ${
                i === 0 ? "lg:col-start-5" : "lg:col-start-9"
              }`}
            >
              <div className="flex flex-col items-start gap-2">
                <p className="text-cap text-foreground">{title}</p>
                <p className="text-p text-foreground">{noWidow(body)}</p>
              </div>
            </div>
          ))}

          {/*
             * Archetypes + the screen they were pulled from — commented
             * out with the archetype list itself (see below): the image
             * placeholder used `lg:aspect-auto lg:self-stretch` to match
             * the archetype column's height, so with that column gone it
             * has nothing to stretch to and collapses to 0 height at
             * lg — an invisible box that was still eating a margin above
             * and below it. That's the "distance stays big" bug: it
             * wasn't the prototype's own spacing, it was a phantom empty
             * row before it. Restore both together, or drop the
             * `lg:aspect-auto lg:self-stretch` pair if the image comes
             * back alone.
             *
             * Spacing audit (archetype list) — every value below is a
             * multiple of 4, but two are inconsistent with how the rest
             * of the page spaces stacked text:
             *   - outer list gap-sp-3 (48px) ....... fine, matches
             *     sibling section rhythm (case-outcome/case-learnings
             *     use sp-2/3)
             *   - per-archetype gap-sp-2 (24px) ..... fine
             *   - name/who gap-1 (4px) .............. fine, tight
             *     pairing (same pattern as case-meta label/value... but
             *     that one uses gap-2/8px, so this is tighter than its
             *     closest precedent)
             *   - divider my-1 (4px) ................ fine
             *   - divider -> volume -> note gap-1 (4px) — too tight:
             *     this is the outer "flex flex-col gap-1" wrapping the
             *     name/who block, the divider, the volume line and the
             *     note paragraph. 4px between three visually distinct
             *     text blocks reads cramped everywhere else on this
             *     page uses gap-2 (8px) as the floor for stacked text
             *     (case-meta, case-problem's row label/headline). Left
             *     as-is here since the block is commented out below —
             *     bump to gap-2 if it comes back.
             *   - verdict pill px-4/py-2 (16/8px) ... fine
            <div className="mt-sp-3 flex w-full flex-col gap-sp-2 lg:flex-row lg:items-stretch">
              <div className="flex flex-col gap-sp-3 lg:w-[292px] lg:shrink-0">
                {archetypes.map((a) => (
                  <div key={a.name} className="flex flex-col gap-sp-2">
                    <div className="flex flex-col items-start gap-1">
                      <div className="flex flex-col items-start gap-1">
                        <p className="text-[22px] font-[570]! text-foreground">{a.name}</p>
                        <p className="text-cap text-muted">{a.who}</p>
                      </div>
                      <div className="my-1 h-px w-full bg-zinc-300" />
                      <p className="text-cap" style={{ color: a.accent }}>
                        {a.volume}
                      </p>
                      <p className="whitespace-pre-line text-p text-foreground">{a.note}</p>
                    </div>
                    <div className="flex items-center justify-center rounded bg-zinc-200 px-4 py-2">
                      <p className="text-cap text-muted">{a.verdict}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* placeholder — swap for the real PD Point exam-request screen
                  ("The PD Point exam-request screen the three archetypes shared.") *\/}
              <div className="relative aspect-[714/687] w-full flex-1 overflow-hidden bg-zinc-200 lg:aspect-auto lg:self-stretch">
                <CornerMasks fill="#fafaf8" />
              </div>
            </div>
            */}
        </Grid>
      </Container>

      {/* "The critical insight" is the payoff, a level up from the tension
          cards above, so it sits in its own row here. */}
      <Container className="mt-sp-4">
        <Grid>
          <div className="col-span-4 flex flex-col gap-sp-4 md:col-span-8 lg:col-span-8 lg:col-start-5">
            {/* The trade-off, as a spectrum — the payoff, a level up from the build-up above */}
            <div className="flex flex-col items-start gap-sp-2">
              <h3 className="text-h3 text-foreground">The critical insight</h3>
              <p className="text-cap uppercase text-muted">Who are we optimizing for?</p>

              <div className="flex w-full flex-col gap-sp-2">
                <div className="flex justify-between gap-sp-2">
                  <div className="flex flex-col items-start gap-2">
                    <p className="text-cap text-foreground">Occasional</p>
                    <p className="text-p text-foreground">Split into steps</p>
                    <p className="text-p text-muted">← fewer fields per screen</p>
                  </div>
                  <div className="flex flex-col items-center gap-2 text-center">
                    <p className="text-cap text-foreground">Variety</p>
                    <p className="text-p text-foreground">Steps + consistency</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 text-right">
                    <p className="text-cap text-foreground">Heavy</p>
                    <p className="text-p text-foreground">Single tuned screen</p>
                    <p className="text-p text-muted">fewer steps per flow →</p>
                  </div>
                </div>

                {/* Not interactive — the dots mark where each archetype sits. */}
                <div
                  aria-hidden="true"
                  className="flex items-center justify-between rounded-full p-2"
                  style={{
                    background:
                      "linear-gradient(90deg, hsl(150 60% 48%) 0%, hsl(45 70% 55%) 50%, hsl(5 65% 52%) 100%)",
                  }}
                >
                  <TrackDot />
                  <TrackDot />
                  <TrackDot />
                </div>
              </div>
            </div>
          </div>
        </Grid>
      </Container>
    </section>
  );
}
