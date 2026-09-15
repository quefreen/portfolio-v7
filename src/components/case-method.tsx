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
      <Grid>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <p className="w-full text-cap uppercase text-foreground">{eyebrow}</p>
          <div className="flex w-full flex-col items-start gap-sp-4">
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
        </div>
      </Grid>
    </Container>
  );
}
