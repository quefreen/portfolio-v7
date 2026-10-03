"use client";

import * as React from "react";
import { Download } from "lucide-react";
import { motion } from "motion/react";
import { Container, Grid } from "@/components/grid";
import { ArrowUpRightIcon } from "@/components/ui/arrow-up-right-icon";
import { CornerMasks } from "@/components/ui/corner-masks";

// Derived from the Merck HorizontalCard in components/cases.tsx — kept
// separate so /about can diverge without touching the home page. Photo on
// the left card, headline text moved to the right card.
// Same anatomy as the nav's pills (gooey-nav.tsx NavLabel / copy-email-button):
// square, px-6 py-3, 16px/24px font-medium, muted -> foreground on hover,
// corner masks instead of rounding. Rest bg is the nav's hover tint (not
// white) because this card is itself white — a white pill would vanish into
// it; corner masks take the card's current bg so the cut reads as the card
// showing through.
function CardButton({
  children,
  icon,
  cornerFill,
  ...props
}: Omit<React.ComponentProps<typeof motion.a>, "children"> & {
  children: React.ReactNode;
  icon?: React.ReactNode;
  cornerFill: string;
}) {
  return (
    <motion.a
      whileTap={{ scale: 0.94, transition: { type: "spring", stiffness: 500, damping: 18 } }}
      className="relative flex items-center gap-2 overflow-hidden whitespace-nowrap max-md:w-full max-md:justify-center bg-[#F4F4F9] px-6 py-3 text-[16px] font-medium leading-6 text-muted transition-colors duration-[400ms] hover:bg-[#FF3E02] hover:text-white [&_svg]:size-3.5 [&_svg]:shrink-0"
      {...props}
    >
      {children}
      {icon}
      <CornerMasks fill={cornerFill} size={8} />
    </motion.a>
  );
}

export function WorkCard() {
  const bg = "#fff";
  return (
    <div className="block">
      <Container>
        <Grid className="max-md:gap-y-0">
          <div
            className="relative col-span-4 h-[216px] overflow-hidden md:h-[450px] md:-mr-6"
            style={{ backgroundColor: bg }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/quefreen.jpg" alt="Quefreen Almeida" className="h-full w-full object-cover object-center" />
            <CornerMasks fill="#fafaf8" corners={["lt", "rt"]} />
          </div>
          <div
            className="relative col-span-4 h-auto md:h-[450px] md:col-span-4 lg:col-span-8"
            style={{ backgroundColor: bg }}
          >
            <div className="flex h-full w-full flex-col items-start px-sp-2 py-sp-4 text-foreground md:px-sp-4">
              <p className="w-full text-left text-[28px] leading-[1.2]">
                <span
                  className="block"
                  style={{
                    background:
                      "radial-gradient(171.91% 436.84% at 46.21% -56.58% in hsl, #000000 0%, #6F6F6F 48%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Brazilian-Italian, based in Malta.
                </span>
                <span className="block text-black">
                  I design for global brands and enterprises to simplify the user experience and drive business results, and I write the code to ship it.
                </span>
              </p>
              <div className="mt-sp-3 flex w-full flex-col gap-3 md:mt-auto md:flex-row md:items-center md:justify-between">
              <CardButton
                href="https://www.linkedin.com/in/quefreen/"
                target="_blank"
                rel="noopener noreferrer"
                cornerFill={bg}
                icon={<ArrowUpRightIcon size={14} />}
              >
                LinkedIn
              </CardButton>
              <CardButton href="/Quefreen_product_designer.pdf" download cornerFill={bg} icon={<Download />}>
                Download Resume
              </CardButton>
              </div>
            </div>
            <CornerMasks fill="#fafaf8" corners={["rt", "rb"]} />
          </div>
        </Grid>
      </Container>
    </div>
  );
}
