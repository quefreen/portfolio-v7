import { Container, Grid } from "./grid";
import { noWidow } from "@/lib/utils";

export function CaseTitle({
  children,
  dark = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
}) {
  return (
    <Container className="mt-sp-3">
      <Grid>
        <h1
          className={`col-span-4 text-h1 md:col-span-8 lg:col-span-11 lg:col-start-1 ${
            dark ? "text-background" : "text-foreground"
          }`}
        >
          {typeof children === "string" ? noWidow(children) : children}
        </h1>
      </Grid>
    </Container>
  );
}
