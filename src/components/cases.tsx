"use client";

import * as React from "react";
import Link from "next/link";
import { Container, Grid } from "./grid";
import { SelectedWorkCard } from "./ui/selected-work-card";
import { CornerCroppedBox } from "./ui/corner-crop-mask";
import { CardDisclaimerLink } from "./ui/card-disclaimer-link";
import { CornerMasks } from "./ui/corner-masks";

const LINKEDIN_URL = "https://www.linkedin.com/in/quefreen/";

const cases = [1, 2, 3];
const hrefs: Record<number, string> = {
  1: "/cases/msd",
  2: "/cases/cormedix",
  3: "/cases/gilead",
};

const merckMedia = (
  <>
    <div className="relative mt-6 h-[calc(100%-24px)] w-1/3 overflow-hidden bg-transparent max-md:w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/merck_mobile.png"
        alt=""
        className="absolute bottom-3 left-3 right-3 top-[60px] h-[calc(100%-72px)] w-[calc(100%-24px)] object-cover object-top"
      />
    </div>
    <div className="relative h-full w-2/3 overflow-hidden bg-transparent max-md:hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/merck02.jpg"
        alt=""
        className="absolute bottom-3 left-0 right-3 top-3 h-[calc(100%-24px)] w-[calc(100%-12px)] object-cover object-top"
      />
    </div>
  </>
);

const gileadMedia = (
  <>
    <div className="relative h-full w-2/3 overflow-hidden bg-transparent max-md:w-full">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/gilead_cas01.jpg" alt="" className="absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)] object-cover object-top max-md:object-left-top" />
    </div>
    <div className="relative h-full w-1/3 overflow-hidden bg-transparent max-md:hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/gilead_cas02.jpg" alt="" className="absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)] object-cover object-top" />
    </div>
  </>
);

const cormedixMedia = (
  <>
    <div className="relative flex h-full w-[40%] flex-col overflow-hidden bg-transparent max-md:hidden">
      <div className="relative box-border h-[calc(60%-24px)] w-full m-3 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cor_cas01.png" alt="" className="h-full w-full object-cover object-top" />
      </div>
      <div className="relative box-border h-[calc(40%-12px)] w-full mx-3 mb-3 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cor_cas02.jpg" alt="" className="h-full w-full object-cover object-left-top" />
      </div>
    </div>
    <div className="relative flex h-full w-[60%] flex-col overflow-hidden bg-transparent max-md:w-full">
      <div className="flex h-[40%] w-full items-start justify-start">
        <div className="relative box-border aspect-square h-[calc(100%-24px)] m-3 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cor_cas03.jpg" alt="" className="h-full w-full object-cover" />
        </div>
        <div className="relative box-border h-[calc(100%-24px)] flex-1 my-3 mr-3 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/cor_cas04.jpg" alt="" className="absolute left-0 top-0 h-auto w-full object-cover" />
        </div>
      </div>
      <div className="relative box-border h-[calc(60%-12px)] w-[calc(100%-24px)] mx-3 mb-3 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/cor_cas05.png" alt="" className="h-full w-full object-cover" />
      </div>
    </div>
  </>
);

const horizontalCardData: {
  company: string;
  title: React.ReactNode;
  media: React.ReactNode;
  hoverColor: string;
  href: string;
}[] = [
  {
    company: "Merck",
    title: (
      <>
        <span
          style={{
            background:
              "radial-gradient(171.91% 436.84% at 46.21% -56.58% in hsl, #004745 0%, #48ACA9 48%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Reframed structurally, overload fixed,{" "}
        </span>
        <span className="text-black">zero backend changes.</span>
      </>
    ),
    media: merckMedia,
    hoverColor: "#48ACA9",
    href: hrefs[1],
  },
  {
    company: "Cormedix",
    title: (
      <>
        <span
          style={{
            background:
              "radial-gradient(171.91% 436.84% at 46.21% -56.58% in hsl, #00142E 0%, #0059CF 40%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          New architecture tailored{" "}
        </span>
        <span className="text-black">for two readers profiles.</span>
      </>
    ),
    media: cormedixMedia,
    hoverColor: "#0567DD",
    href: hrefs[2],
  },
  {
    company: "Gilead",
    title: (
      <>
        <span
          style={{
            background:
              "radial-gradient(171.91% 436.84% at 46.21% -56.58% in hsl, #2F0F00 0%, #FFA007 40%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Structured by emotional state,{" "}
        </span>
        <span className="text-black">a hidden user found.</span>
      </>
    ),
    media: gileadMedia,
    hoverColor: "#FFA007",
    href: hrefs[3],
  },
];

// Horizontal card experiment — TWO independent white cards, not one shared
// background, each with its own rules. Blue is a text card: it grows via
// negative-margin + matching padding on the same side (left bleed 96px,
// right seam-touch one grid gap) — that's what makes its margin genuinely
// EXTRA (the shape inside stays at its exact col-span width) instead of
// shrinking the shape to make room. The image card is pure content: it
// gets zero padding/margin of its own, on any side — it just fills its
// col-span-8 grid cell exactly, no bleed, no framing. Plain Container
// (1264px content, the span-12 law) as the wrapper — not nested inside
// Container fluid's grid track above (same width-trapping bug fixed
// twice already for hero.tsx / companies.tsx / this card).
function HorizontalCard({
  company,
  title,
  media,
  hoverColor,
  href,
}: {
  company: string;
  title: React.ReactNode;
  media: React.ReactNode;
  hoverColor: string;
  href: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const bg = hovered ? hoverColor : "#fff";
  return (
    <Link href={href} className="block" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
    <Container>
      <Grid className="max-md:gap-y-0">
        <div
          className="relative col-span-4 -ml-4 -mr-4 h-[180px] overflow-hidden py-sp-2 pl-4 pr-4 md:h-[450px] md:pb-sp-4 md:pt-sp-4 transition-colors duration-300 md:-ml-8 md:-mr-6 md:pl-8 md:pr-24 lg:-ml-24 lg:pl-24"
          style={{ backgroundColor: bg }}
        >
          <div
            className="flex h-full w-full flex-col items-start justify-center gap-3 text-foreground transition-[filter] duration-300"
            style={hovered ? { filter: "brightness(0) invert(1)" } : undefined}
          >
            <p className="w-full text-left text-[15.54px] text-muted">{company}</p>
            <p className="w-full text-left text-[26px] md:text-[32px] leading-[1.2]">{title}</p>
          </div>
          <CornerMasks fill="#fafaf8" corners={["lt", "rt"]} />
        </div>
        <div
          className="relative col-span-4 -mx-4 h-[360px] md:mx-0 md:h-[450px] transition-colors duration-300 md:col-span-4 lg:col-span-8 lg:-mr-24"
          style={{ backgroundColor: bg }}
        >
          <div className="relative flex h-full w-full overflow-hidden">{media}</div>
          <CornerMasks fill="#fafaf8" corners={["rt", "rb"]} />
        </div>
      </Grid>
    </Container>
    </Link>
  );
}

export function Cases() {
  return (
    <section id="cases" className="mt-sp-5 flex w-full flex-col gap-sp-2">
      {/* Plain (non-fluid) Container — same max-w-desktop cap and gutters
          as the reference 12-col grid (grid-overlay.tsx), so span-12 text
          lines up with it exactly, independent of the fluid cards below. */}
      <Container>
        <Grid>
          <h2 className="col-span-4 text-marker text-foreground md:col-span-8 lg:col-span-12">
            Selected works.
          </h2>
        </Grid>
      </Container>

      {/* Vertical cards — disabled for now (see horizontal card experiment
          below), re-enable when ready. */}
      {false && (
      <Container fluid>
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
      )}

      {horizontalCardData.map((data, i) => (
        <HorizontalCard
          key={i}
          company={data.company}
          title={data.title}
          media={data.media}
          hoverColor={data.hoverColor}
          href={data.href}
        />
      ))}
    </section>
  );
}
