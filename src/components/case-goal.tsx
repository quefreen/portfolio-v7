import { Container, Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";
import { noWidow } from "@/lib/utils";

export function CaseGoal({
  eyebrow = "The goal",
  headline = "Two things, agreed before anything was designed.",
  points,
}: {
  eyebrow?: string;
  headline?: string;
  points: [string, string];
}) {
  return (
    <Container className="mt-sp-5">
      <Grid>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <div className="flex flex-col items-start gap-2">
            <p className="w-full text-cap uppercase text-foreground">{eyebrow}</p>
            <p className="text-h3 text-foreground">{noWidow(headline)}</p>
          </div>
          <div className="flex w-full flex-col items-stretch gap-sp-2 md:flex-row md:items-center">
            {points.map((point) => (
              <div
                key={point}
                className="relative flex min-h-[180px] flex-1 md:h-[280px] items-start overflow-hidden bg-white p-sp-3"
              >
                <p className="whitespace-pre-line text-[20px] leading-[1.4] md:text-[24px] tracking-[-0.02em] text-foreground">
                  {point}
                </p>
                <CornerMasks fill="#fafaf8" />
              </div>
            ))}
          </div>
        </div>
      </Grid>
    </Container>
  );
}
