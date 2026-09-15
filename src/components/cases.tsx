import Link from "next/link";
import { Container, Grid } from "./grid";
import { SelectedWorkCard } from "./ui/selected-work-card";
import { CornerCroppedBox } from "./ui/corner-crop-mask";
import { CardDisclaimerLink } from "./ui/card-disclaimer-link";

const LINKEDIN_URL = "https://www.linkedin.com/in/quefreen/";

const cases = [1, 2, 3];
const hrefs: Record<number, string> = {
  1: "/cases/msd",
  2: "/cases/cormedix",
  3: "/cases/gilead",
};

export function Cases() {
  return (
    <section id="cases" className="mt-sp-4 w-full">
      <Container className="flex flex-col gap-sp-2">
        <Grid>
          <h2 className="col-span-4 text-marker text-foreground md:col-span-8 lg:col-span-12">
            Problems worth solving.
          </h2>
        </Grid>

        <Grid>
          {cases.map((i) => {
            const card = (
                <SelectedWorkCard
                hoverBg={i === 1 ? "#48aca9" : i === 2 ? "#0567DD" : undefined}
                accent={i === 1 ? "#48aca9" : i === 2 ? "#e0b23a" : "#3a7ce0"}
                headline={i === 1 ? "Reframed structurally, overload fixed," : ""}
                headlineEmphasis={i === 1 ? "zero backend changes." : ""}
                images={undefined}
                headerFill="#fff"
                fullBleed
                headlinePosition="top-center"
                headlineImage={
                  i === 1
                    ? "/Reframed structurally, overload fixed, zero backend changes..svg"
                    : undefined
                }
                illustration={
                  i === 1 ? (
                    <>
                      <img
                        src="/softmsd.svg"
                        alt=""
                        className="absolute bottom-0 left-0 w-full translate-y-[-20%] opacity-50"
                      />
                      <img
                        src="/thumb_msd.webp"
                        alt=""
                        className="absolute left-1/2 top-[210px] h-auto w-[calc(100%-48px)] -translate-x-1/2"
                      />
                    </>
                  ) : i === 2 ? (
                    <>
                      <CornerCroppedBox
                        size={18}
                        className="relative h-full w-full"
                        style={{
                          background:
                            "radial-gradient(150% 97.68% at 50% 2.32%, rgba(6, 103, 221, 0.00) 41.35%, #0667DD 81.73%), url(/cormedixthumb.jpg) lightgray 50% / cover no-repeat",
                        }}
                      />
                      <img
                        src="/New architecture tailored for two reader profiles..svg"
                        alt=""
                        className="absolute bottom-[48px] left-1/2 h-[114px] w-auto -translate-x-1/2"
                      />
                    </>
                  ) : i === 3 ? (
                    <>
                      <img
                        src="/softgilead.svg"
                        alt=""
                        className="absolute left-1/2 top-1/2 w-full -translate-x-1/2 -translate-y-1/2 opacity-50"
                      />
                      <img
                        src="/Structured by emotional state, a hidden user found (2).svg"
                        alt=""
                        className="absolute left-1/2 top-[48px] h-[114px] w-auto -translate-x-1/2"
                      />
                      <img
                        src="/gilead-hero.jpg"
                        alt=""
                        className="absolute left-[24px] top-[210px] h-auto w-[calc(100%-48px)]"
                      />
                      <p className="absolute inset-x-0 bottom-[24px] text-center text-base leading-5 text-muted">
                        Shared here for meeting presentations.
                        <br />
                        <CardDisclaimerLink href={LINKEDIN_URL}>Get in touch on LinkedIn</CardDisclaimerLink>.
                      </p>
                    </>
                  ) : undefined
                }
              />
            );

            return (
              <div key={i} className="col-span-4 md:col-span-4 lg:col-span-4">
                {/* placeholder copy/images — swap for the real case */}
                {i === 3 ? (
                  // Gilead: presentation-only, not a real clickable case page (see the card's own disclaimer)
                  <div className="block">{card}</div>
                ) : (
                  <Link href={hrefs[i]} className="block">
                    {card}
                  </Link>
                )}
              </div>
            );
          })}
        </Grid>
      </Container>
    </section>
  );
}
