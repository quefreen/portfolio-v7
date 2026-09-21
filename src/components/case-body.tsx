import { Container, Grid } from "./grid";
import { noWidow } from "@/lib/utils";

/** Renders text with `**phrase**` markers as semi-bold emphasis. */
function renderRich(text: string) {
  return noWidow(text)
    .split(/(\*\*.+?\*\*)/g)
    .map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <span key={i} className="font-[570]">
          {part.slice(2, -2)}
        </span>
      ) : (
        <span key={i}>{part}</span>
      ),
    );
}

export function CaseBody({
  eyebrow,
  paragraphs,
  columns,
  layout = "stacked",
  dark = false,
}: {
  eyebrow: string;
  paragraphs?: string[];
  /** "split" only: paragraphs grouped per column, each column stacked internally. */
  columns?: string[][];
  /** "split" spans the full 12 columns and lays content side by side (6 columns each). */
  layout?: "stacked" | "split";
  dark?: boolean;
}) {
  const isSplit = layout === "split";
  const textClassName = `w-full text-p ${dark ? "text-background" : "text-foreground"}`;
  const captionClassName = `w-full text-cap uppercase ${dark ? "text-background" : "text-foreground"}`;

  return (
    <Container className="mt-sp-5">
      <Grid>
        {isSplit && columns ? (
          // Case text pattern — one row: caption + each paragraph column,
          // all span 4 (fills all 12), side by side, not stacked. `relative` on
          // each item is required, not decorative — CaseWhiteBand is
          // position:absolute, and per CSS paint order positioned elements
          // always paint above static siblings regardless of DOM order, so
          // a static item here would render invisibly underneath the band.
          <>
            <p className={`relative col-span-4 md:col-span-2 lg:col-span-4 ${captionClassName}`}>{eyebrow}</p>
            {columns.map((column, i) => (
              <div
                key={i}
                className={`relative col-span-4 flex flex-col gap-sp-2 md:col-span-3 ${
                  columns.length === 1 ? "lg:col-span-8" : "lg:col-span-4"
                }`}
              >
                {column.map((paragraph, j) => (
                  <p key={j} className={textClassName}>
                    {renderRich(paragraph)}
                  </p>
                ))}
              </div>
            ))}
          </>
        ) : (
          <div className="relative col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
            <p className={captionClassName}>{eyebrow}</p>
            <div className="flex w-full flex-col items-start gap-sp-3">
              {(paragraphs ?? []).map((paragraph, i) => (
                <p key={i} className={textClassName}>
                  {renderRich(paragraph)}
                </p>
              ))}
            </div>
          </div>
        )}
      </Grid>
    </Container>
  );
}
