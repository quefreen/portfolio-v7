import { Container, Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";
import { noWidow } from "@/lib/utils";

export type ProblemRow = {
  label: string;
  headline: string;
  cards: [string, string];
};

export function CaseProblem({
  eyebrow = "The problem",
  rows,
}: {
  eyebrow?: string;
  rows: ProblemRow[];
}) {
  return (
    <Container className="mt-sp-5">
      <Grid>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <p className="w-full text-cap uppercase text-foreground">{eyebrow}</p>
          {rows.map((row) => (
            <div key={row.label} className="flex w-full flex-col gap-sp-2 md:flex-row">
              <div className="flex flex-1 flex-col items-start gap-2">
                <p className="text-cap text-muted">{row.label}</p>
                <p className="text-h3 text-foreground">{noWidow(row.headline)}</p>
              </div>
              {row.cards.map((card) => (
                <div
                  key={card}
                  className="relative flex min-h-[180px] flex-1 md:h-[280px] items-start overflow-hidden bg-white p-sp-3"
                >
                  <p className="whitespace-pre-line text-[20px] leading-[1.4] md:text-[24px] tracking-[-0.02em] text-foreground">
                    {card}
                  </p>
                  <CornerMasks fill="#fafaf8" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </Grid>
    </Container>
  );
}
