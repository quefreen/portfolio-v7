import { ArrowRight } from "lucide-react";
import { Container, Grid } from "./grid";
import { noWidow } from "@/lib/utils";

// Site's accent orange — same value nav.tsx passes as GooeyNav's activeColor.
const ACCENT = "#FF3E02";

export type Learning = {
  id: string;
  title: string;
  body: string;
};

export function CaseLearnings({
  eyebrow = "Learnings",
  intro = "Four things this project taught me about designing something elegant inside constraints you can't remove.",
  learnings,
  columns = 2,
  showFirstArrow = true,
  fullWidth = false,
  firstTitleAccent = false,
}: {
  eyebrow?: string;
  intro?: string;
  learnings: Learning[];
  columns?: 2 | 3;
  showFirstArrow?: boolean;
  fullWidth?: boolean;
  firstTitleAccent?: boolean;
}) {
  return (
    <Container className="mt-sp-5">
      {/* Same structure as case-challenge.tsx / case-what-i-did.tsx /
          case-outcome.tsx: caption (span 4, left) + content (span 8,
          right, col-start-5) — not stacked in one shared column. */}
      <Grid>
        <p className="col-span-4 text-cap uppercase text-foreground">{eyebrow}</p>
        <div
          className={`col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 ${
            fullWidth ? "lg:col-span-12" : "lg:col-span-8 lg:col-start-5"
          }`}
        >
          {intro && <p className="max-w-xl text-p text-foreground">{noWidow(intro)}</p>}
          <div
            className={`mt-sp-3 grid w-full grid-cols-1 gap-x-sp-4 gap-y-sp-3 ${
              columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            }`}
          >
            {learnings.map(({ id, title, body }, i) => (
              <div key={id} className="flex flex-col items-start gap-sp-2">
                <div className="flex flex-col items-start gap-2">
                  <p
                    className="flex items-center gap-2 text-[22px] font-[430] leading-[1.3] tracking-[-0.02em] text-foreground"
                    style={firstTitleAccent && i === 0 ? { color: ACCENT } : undefined}
                  >
                    {showFirstArrow && i === 0 && (
                      <ArrowRight
                        className="h-5 w-5 shrink-0 animate-nudge-x"
                        style={{ color: ACCENT }}
                        aria-hidden="true"
                      />
                    )}
                    {noWidow(title)}
                  </p>
                  <p className="text-p text-foreground">{noWidow(body)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Grid>
    </Container>
  );
}
