import { Container, Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";
import { noWidow } from "@/lib/utils";

export function AboutHero() {
  return (
    <Container className="mt-sp-3">
      <Grid className="items-center">
        <div className="relative col-span-4 aspect-[392/489] w-full overflow-hidden bg-zinc-200 md:col-span-8 lg:col-span-4 lg:col-start-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/quefreen.jpg" alt="Quefreen Almeida" className="h-full w-full object-cover" />
          <CornerMasks fill="#fafaf8" />
        </div>

        <div className="col-span-4 mt-sp-3 flex flex-col items-start gap-sp-2 md:col-span-8 md:mt-sp-3 lg:col-span-6 lg:col-start-6 lg:mt-0">
          <h1 className="whitespace-pre-line text-display text-foreground">
            {"Turning\ncomplex business\nconstraints\ninto reliable\ndigital products."}
          </h1>
          <p className="text-p text-muted">
            {noWidow("Bridging 7 years of visual craft with the reality of front-end execution.")}
          </p>
        </div>
      </Grid>
    </Container>
  );
}
