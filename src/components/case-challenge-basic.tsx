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
  intro: string;
  cards: [ChallengeCard, ChallengeCard];
}) {
  return (
    <Container className="mt-sp-5">
      <Grid>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <div className="flex flex-col items-start gap-2">
            <p className="w-full text-cap uppercase text-foreground">{eyebrow}</p>
            <p className="text-h3 text-foreground">{headline}</p>
          </div>
          <p className="text-p text-foreground">{intro}</p>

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
        </div>
      </Grid>
    </Container>
  );
}
