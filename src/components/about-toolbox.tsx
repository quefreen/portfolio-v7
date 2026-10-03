import { Container, Grid } from "./grid";

const rows: { label: string; value: string }[] = [
  { label: "Design", value: "Systems Thinking, Behavioral Architecture, Rapid Prototyping, 3D Modeling" },
  { label: "Code", value: "Next.js, React, Tailwind CSS, Python" },
];

export function AboutToolbox({ className = "mt-sp-5" }: { className?: string }) {
  return (
    <Container className={className}>
      <Grid>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <p className="w-full text-cap uppercase text-foreground">Toolbox &amp; stack</p>
          <div className="flex w-full flex-col">
            {rows.map((row) => (
              <div
                key={row.label}
                className="flex w-full flex-col items-start gap-1 border-t border-zinc-300 py-sp-2 first:border-t-0 md:flex-row md:items-baseline md:gap-sp-3"
              >
                <p className="w-[120px] shrink-0 text-cap uppercase text-muted">{row.label}</p>
                <p className="text-p text-foreground">{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      </Grid>
    </Container>
  );
}
