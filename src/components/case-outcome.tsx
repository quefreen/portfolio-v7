import type { LucideIcon } from "lucide-react";
import { Container, Grid } from "./grid";
import { noWidow } from "@/lib/utils";

export type OutcomeStat = {
  Icon: LucideIcon;
  headline: string;
  body: string;
};

export function CaseOutcome({
  eyebrow = "The outcome",
  stats,
  hideIcons = false,
}: {
  eyebrow?: string;
  stats: OutcomeStat[];
  hideIcons?: boolean;
}) {
  return (
    <Container className="mt-sp-5">
      {/* Same structure as case-challenge.tsx / case-what-i-did.tsx:
          caption (span 4, left) + content (span 8, right, col-start-5) —
          not stacked in one shared column. */}
      <Grid>
        <p className="col-span-4 text-cap uppercase text-foreground">{eyebrow}</p>
        <div className="col-span-4 grid grid-cols-1 gap-sp-2 md:col-span-8 lg:col-span-8 lg:col-start-5 sm:grid-cols-3">
          {stats.map(({ Icon, headline, body }) => (
            <div key={headline} className="flex flex-col items-start gap-sp-2">
              {!hideIcons && (
                <div className="flex h-10 w-10 items-center justify-center rounded border border-zinc-300">
                  <Icon className="h-5 w-5 text-muted" />
                </div>
              )}
              <div className="flex flex-col items-start gap-2">
                <p className="text-h3 text-foreground">{noWidow(headline)}</p>
                <p className="text-p text-foreground">{noWidow(body)}</p>
              </div>
            </div>
          ))}
        </div>
      </Grid>
    </Container>
  );
}
