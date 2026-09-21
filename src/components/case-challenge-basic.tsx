import { Container, Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";

export type ChallengeCard = {
  title: string;
  /** A paragraph (string) or a bullet list (string[]). */
  content: string | string[];
};

export function CaseChallengeBasic({
  eyebrow = "The biggest challenge",
  headline,
  intro,
  cards,
}: {
  eyebrow?: string;
  headline: string;
  /** A single paragraph, or multiple stacked paragraphs. */
  intro: string | string[];
  cards?: [ChallengeCard, ChallengeCard];
}) {
  const introParagraphs = Array.isArray(intro) ? intro : [intro];

  return (
    <Container className="mt-sp-5">
      {/* Same structure as case-challenge.tsx: caption (span 4, left) +
          headline/paragraph stacked (span 8, right, col-start-5) — not
          stacked in one shared column. */}
      <Grid>
        <p className="col-span-4 text-cap uppercase text-foreground">{eyebrow}</p>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-8 lg:col-start-5">
          <p className="text-h3 text-foreground">{headline}</p>
          {introParagraphs.map((paragraph, i) => (
            <p key={i} className="text-p text-foreground">
              {paragraph}
            </p>
          ))}

          {cards && (
            <div className="mt-sp-2 grid w-full grid-cols-1 gap-sp-2 md:grid-cols-2">
              {cards.map((card) => (
                <div
                  key={card.title}
                  className="relative flex flex-col items-start gap-2 overflow-hidden bg-white p-sp-3"
                >
                  <p className="text-cap uppercase text-muted">{card.title}</p>
                  {Array.isArray(card.content) ? (
                    <ul className="flex flex-col gap-2">
                      {card.content.map((line) => (
                        <li key={line} className="text-p text-foreground">
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-p text-foreground">{card.content}</p>
                  )}
                  <CornerMasks fill="#fafaf8" />
                </div>
              ))}
            </div>
          )}
        </div>
      </Grid>
    </Container>
  );
}
