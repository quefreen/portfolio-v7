import { Container, Grid } from "./grid";
import { noWidow } from "@/lib/utils";

const LG_COL_SPAN_CLASSNAME: Record<number, string> = {
  8: "lg:col-span-8",
  10: "lg:col-span-10",
  11: "lg:col-span-11",
  12: "lg:col-span-12",
};

export function CaseTitle({
  children,
  dark = false,
  lgColSpan = 8,
}: {
  children: React.ReactNode;
  dark?: boolean;
  /** Title width at the lg breakpoint, out of the 12-col grid. Defaults to 8. */
  lgColSpan?: 8 | 10 | 11 | 12;
}) {
  return (
    <Container className="mt-sp-3">
      <Grid>
        <h1
          className={`col-span-4 text-h1 md:col-span-8 lg:col-start-1 ${LG_COL_SPAN_CLASSNAME[lgColSpan]} ${
            dark ? "text-background" : "text-foreground"
          }`}
        >
          {typeof children === "string" ? noWidow(children) : children}
        </h1>
      </Grid>
    </Container>
  );
}
