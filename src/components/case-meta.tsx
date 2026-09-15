import { Container, Grid } from "./grid";

export type MetaStat = { label: string; value: string };

export function CaseMeta({
  stats,
  endMarkerRef,
  dark = false,
}: {
  stats: MetaStat[];
  /** Zero-height anchor rendered right after the last stat — not a visible line, just a Y-position reference for other elements to measure against. */
  endMarkerRef?: React.RefObject<HTMLDivElement | null>;
  dark?: boolean;
}) {
  return (
    <Container className="mt-sp-3">
      <Grid>
        {stats.map((stat, i) => (
          <div key={stat.label} className="col-span-2 flex flex-col items-start gap-2 md:col-span-2 lg:col-span-2">
            <p
              className={`text-[12px] font-[570] uppercase tracking-[-0.02em] ${
                dark ? "text-background/70" : "text-muted"
              }`}
            >
              {stat.label}
            </p>
            <p className={`text-cap font-normal ${dark ? "text-background" : "text-foreground"}`}>
              {stat.value}
            </p>
            {i === stats.length - 1 && <div ref={endMarkerRef} />}
          </div>
        ))}
      </Grid>
    </Container>
  );
}
