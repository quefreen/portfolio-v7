import { Container, Grid } from "@/components/grid";
import { SelectedWorkCard } from "@/components/ui/selected-work-card";
import MagnetLines from "@/components/ui/MagnetLines";

const cases = [1, 2, 3];

export default function CardsPlayground() {
  return (
    <div className="flex flex-col items-center bg-background font-sans">
      <section className="mt-sp-4 w-full">
        <Container className="flex flex-col gap-sp-2">
          <Grid>
            <h2 className="col-span-4 text-marker text-foreground md:col-span-8 lg:col-span-12">
              selected work
            </h2>
          </Grid>

          <Grid>
            {cases.map((i) => (
              <div key={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                {/* placeholder copy/images — swap for the real case */}
                <SelectedWorkCard
                  accent={i === 1 ? "#48aca9" : i === 2 ? "#e0b23a" : "#3a7ce0"}
                  headline="Reframed structurally, overload fixed,"
                  headlineEmphasis="zero backend changes."
                  images={i === 1 ? undefined : ["/image-26.png", "/image-27.png"]}
                  fullBleed={i === 1}
                  illustration={
                    i === 1 ? (
                      <MagnetLines
                        rows={10}
                        columns={11}
                        containerSize="60vmin"
                        lineColor="white"
                        lineWidth="0.8vmin"
                        lineHeight="5vmin"
                        baseAngle={0}
                        style={{ margin: "2rem auto" }}
                      />
                    ) : undefined
                  }
                />
              </div>
            ))}
          </Grid>
        </Container>
      </section>
    </div>
  );
}
