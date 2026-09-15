import { Container, Grid } from "./grid";
import { HeroReel } from "./ui/hero-reel";
import { CornerMasks } from "./ui/corner-masks";

export function Hero() {
  return (
    <section className="w-full">
      <Container className="flex h-[80vh] flex-col gap-[40px]">
        {/* plain flex item, not a Grid row — the box always spans 100% width
            anyway (col-span-4/8/12 = full width at every breakpoint), and a
            single auto-sized grid row doesn't reliably stretch to fill a
            flex-1 ancestor's height, so this stayed at its content's
            (dynamic) height instead of the intended 80vh split. */}
        <div className="relative min-h-0 w-full flex-1 overflow-hidden">
          <HeroReel />
          <CornerMasks fill="#fafaf8" />
        </div>

        <Grid>
          <h1 className="col-span-4 text-h1 text-foreground md:col-span-8 lg:col-span-6">
            Designer by craft.
            <br />
            Builder by code.
          </h1>
          <p className="col-span-4 text-h3 text-foreground md:col-span-8 lg:col-span-5 lg:col-start-8">
            I design and ship high-stakes products in regulated industries,
            with enough code to close the delivery gap.
          </p>
        </Grid>
      </Container>
    </section>
  );
}
