import { Grid } from "./grid";
import { CornerMasks } from "./ui/corner-masks";

const companies = ["Nestlé", "Danone", "MSD", "P&G", "Gilead", "Bayer"];

export function Companies() {
  return (
    <section className="w-full">
      {/* No outer Container fluid wrapper — it would cap available width
          at its own 1344px content area, trapping this card below its
          own max-w-desktop-card and silently shrinking the 1264px law.
          The card is self-sufficient: its own mx-auto + max-w-desktop-card
          + responsive px is what caps growth AND guarantees it never
          touches the viewport edge, at every breakpoint, on its own. */}
      <div className="relative mx-auto w-full max-w-desktop-card bg-white px-4 pt-sp-3 pb-sp-4 md:px-8 lg:px-24">
        <Grid>
          <h1 className="col-span-4 text-h1 text-foreground md:col-span-8 lg:col-span-6">
            Designer by craft.
            <br />
            AI-assisted builder.
          </h1>
          <p className="col-span-4 text-h3 text-foreground md:col-span-8 lg:col-span-5 lg:col-start-8">
            I design for enterprises: design-to-code and design systems,
            with enough of my own code to close the delivery gap.
          </p>
        </Grid>

        <div className="mt-sp-3 w-full border-t border-zinc-300/50" />

        <Grid className="mt-sp-3">
          <h2 className="col-span-4 text-marker text-[1.25rem] leading-[16px] text-foreground md:col-span-8 lg:col-span-5">
            Companies I&apos;ve worked with
          </h2>
          <div className="col-span-4 mt-sp-2 grid grid-cols-3 gap-x-sp-2 gap-y-sp-1 md:col-span-8 md:mt-sp-2 lg:col-span-5 lg:col-start-8 lg:mt-0">
            {companies.map((name) => (
              <p key={name} className="text-p text-muted">
                {name}
              </p>
            ))}
          </div>
        </Grid>

        <CornerMasks fill="#fafaf8" />
      </div>
    </section>
  );
}
