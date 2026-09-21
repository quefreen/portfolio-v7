import { Container, Grid } from "./grid";

export type MethodBlock = {
  title: string;
  paragraphs: string[];
};

export function CaseMethod({
  eyebrow = "Method",
  blocks,
}: {
  eyebrow?: string;
  blocks: MethodBlock[];
}) {
  return (
    <Container className="mt-sp-5">
      {/* Same structure as case-challenge.tsx: caption (span 4, left) +
          content (span 8, right, col-start-5) — not stacked in one
          shared column. */}
      <Grid>
        <p className="col-span-4 text-cap uppercase text-foreground">{eyebrow}</p>
        <div className="col-span-4 flex flex-col items-start gap-sp-4 md:col-span-8 lg:col-span-8 lg:col-start-5">
          {blocks.map((block) => (
            <div key={block.title} className="flex w-full flex-col items-start gap-sp-2">
              <p className="text-h3 text-foreground">{block.title}</p>
              {block.paragraphs.map((paragraph, i) => (
                <p key={i} className="text-p text-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>
      </Grid>
    </Container>
  );
}
