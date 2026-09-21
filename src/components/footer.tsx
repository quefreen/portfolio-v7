"use client";

import * as React from "react";
import Link from "next/link";
import { Container, Grid } from "./grid";
import { Book } from "./ui/book";
import { GooeyNav } from "./ui/gooey-nav";
import { ArrowUpRightIcon } from "./ui/arrow-up-right-icon";
import { FooterEmailLink } from "./ui/footer-email-link";

// Footer sits on the dark bg-foreground section — the corner masks need to
// scoop to that color, not the light page background gooey-nav defaults to.
const FOOTER_BG = "#171717";

const footerMainLinks = [
  { label: "home", href: "/" },
  { label: "cases", href: "/#cases" },
  { label: "AI Lab", href: "/lab" },
  { label: "about", href: "/about" },
];

const footerExternalLinks = [
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/quefreen/",
    icon: <ArrowUpRightIcon size={14} />,
    target: "_blank",
    rel: "noopener noreferrer",
  },
];

// Traced from the redone reference draft (_footer/Group 1667.svg): 4 bars,
// baseline-aligned (bottom edge at 311 for all), each one sized to a real
// cover's own aspect ratio (confirmed by matching w/h ratio to the source
// images — no more forcing every box to ~0.70 regardless of what goes in
// it). "Dont make me thunk" and "Steal like an artist" weren't in that
// draft — added back in the middle gap, same real-ratio rule and the same
// ~20px rhythm the other four sit at.
// Depth (spine thickness) scaled linearly from each edition's real page
// count — Steal Like an Artist (160pp, the thinnest) maps to MIN_DEPTH,
// The Lord of the Rings (1,216pp, the thickest) to MAX_DEPTH, everything
// else interpolated between.
const MIN_DEPTH = 20;
const MAX_DEPTH = 140;
const MIN_PAGES = 160;
const MAX_PAGES = 1216;

function depthForPages(pages: number) {
  const t = (pages - MIN_PAGES) / (MAX_PAGES - MIN_PAGES);
  return Math.round(MIN_DEPTH + t * (MAX_DEPTH - MIN_DEPTH));
}

// Back-cover colors are each book's own real color, given directly (not
// picked from a generic palette): dark grey / ruby red / lightly-saturated
// red / dark grey / dark grey / gold.
const books: { x: number; w: number; h: number; color: string; img: string; pages: number }[] = [
  { x: 0, w: 144, h: 212, color: "#2B2B2B", img: "/factfullness.jpg", pages: 352 },
  { x: 164, w: 195, h: 311, color: "#9B111E", img: "/the divine comedy.jpg", pages: 752 },
  { x: 379, w: 211, h: 270, color: "#CC3333", img: "/dont make me thunk.jpg", pages: 216 },
  { x: 610, w: 231, h: 230, color: "#2B2B2B", img: "/steal like an artist.jpg", pages: 160 },
  { x: 861, w: 129, h: 199, color: "#2B2B2B", img: "/lord of the rings.jpg", pages: 400 },
  { x: 1010, w: 152, h: 252, color: "#D4AF37", img: "/dnd.jpg", pages: 250 },
];

const STAGE_WIDTH = 1162;
const STAGE_HEIGHT = 311;

export function Footer() {
  const [scale, setScale] = React.useState(0);
  const hostRef = React.useRef<HTMLDivElement | null>(null);

  React.useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    setScale(host.getBoundingClientRect().width / STAGE_WIDTH);
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / STAGE_WIDTH);
    });
    ro.observe(host);
    return () => ro.disconnect();
  }, []);

  return (
    <footer className="relative w-full overflow-hidden bg-foreground">
      <Container className="relative z-10 py-sp-4">
        <Grid>
          <div className="col-span-4 self-start md:col-span-2 lg:col-span-2 lg:col-start-1">
            {/* Mobile only — matches the nav's own "quef  product designer"
                inline lockup instead of this block's own 3-line stack,
                which stays for md+ (see the hidden md:flex block below). */}
            <div className="flex items-center gap-sp-1 md:hidden">
              <p className="text-p font-semibold text-background">quef</p>
              <p className="whitespace-nowrap text-p text-background/60">product designer</p>
            </div>
            <div className="hidden flex-col items-start md:flex">
              <p className="text-p font-semibold text-background">quef</p>
              <p className="text-p text-background/60">product</p>
              <p className="text-p text-background/60">designer</p>
            </div>
          </div>

          <div className="col-span-4 mt-sp-3 self-start md:col-span-6 md:mt-0 lg:col-span-6 lg:col-start-3">
            <p className="text-lead text-background">
              For new projects, RPG sessions or just a good design chat, reach out.
            </p>
          </div>

          <div className="col-span-4 my-sp-3 border-t border-background/20 md:col-span-8 lg:col-span-12" />

          <div className="col-span-4 mt-sp-3 self-start md:col-span-2 md:mt-0 lg:col-span-2 lg:col-start-1">
            {/* Mobile only — plain wrapping row instead of GooeyNav's
                vertical list, to keep the footer shorter on a small
                screen. md+ keeps the original vertical GooeyNav list
                unchanged (the hidden md:flex block right after). */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 md:hidden">
              {footerMainLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="text-p text-background/60 hover:text-background"
                >
                  {l.label}
                </Link>
              ))}
              {/* FooterEmailLink's own default className (leading-6, a
                  fixed 24px) no longer hardcodes into its base string, so
                  passing text-p here cleanly overrides it via cn/twMerge —
                  same font-size AND same line-height ratio as its siblings
                  in this row, not just a matching font-size. */}
              <FooterEmailLink className="text-p" />
              {/* resume/linkedin leave the site — no click-selected/orange state, same as the nav's cv/in group */}
              {footerExternalLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target={l.target}
                  rel={l.rel}
                  className="flex items-center gap-1 text-p text-background/60 hover:text-background"
                >
                  {l.label}
                  {l.icon}
                </a>
              ))}
            </div>

            {/* No gap-6 here — footerMainLinks' own GooeyNav items sit flush
                against each other (closed-seam pulls the gap to -1px, since
                value={-1} means nothing's active), so a gap-6 wrapper made
                the plain-text "email" row stick out with visibly more space
                around it than its neighbors have between themselves. */}
            <div className="hidden flex-col items-start md:flex">
              <GooeyNav
                items={footerMainLinks}
                orientation="vertical"
                activeColor="#FF3E02"
                cornerFill={FOOTER_BG}
                restClassName="bg-transparent"
                hoverClassName=""
                restTextClassName="text-background/60 hover:text-background"
                itemClassName="pl-0"
                value={-1}
              />
              {/* Matches the GooeyNav siblings' rendered classes above/below
                  (SIZES.md.label's pr-6 py-3 text-[16px] leading-6 + NavLabel's
                  font-medium, minus the pl-6 they drop via itemClassName="pl-0")
                  — without this, the button was noticeably lighter-weight and
                  shorter (no py-3) than the plain-text links around it. */}
              <FooterEmailLink className="py-3 pr-6 text-[16px] font-medium leading-6" />
              <GooeyNav
                items={footerExternalLinks}
                orientation="vertical"
                activeColor="#FF3E02"
                cornerFill={FOOTER_BG}
                restClassName="bg-transparent"
                hoverClassName=""
                restTextClassName="text-background/60 hover:text-background"
                itemClassName="pl-0"
                value={-1}
              />
            </div>
          </div>

          <div className="col-span-4 mt-sp-4 self-end md:col-span-6 md:mt-0 lg:col-span-10 lg:col-start-3">
            <div ref={hostRef} className="relative isolate w-full" style={{ height: STAGE_HEIGHT * scale }}>
              <div
                className="absolute bottom-0 left-0"
                style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, transform: `scale(${scale})`, transformOrigin: "bottom left" }}
              >
                {books.map((book, i) => (
                  <div
                    key={i}
                    className="absolute bottom-0 flex items-end"
                    style={{ left: book.x, height: STAGE_HEIGHT, zIndex: i }}
                  >
                    <Book
                      width={book.w}
                      height={book.h}
                      depth={depthForPages(book.pages)}
                      color={book.color}
                      imgSrc={book.img}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-4 my-sp-3 border-t border-background/20 md:col-span-8 lg:col-span-12" />

          <div className="col-span-4 flex items-center md:col-span-2 lg:col-span-2 lg:col-start-1">
            <p className="text-cap text-background/60">Based in Sliema, Malta</p>
          </div>

          <div className="col-span-4 flex items-center justify-end gap-sp-1 md:col-span-6 lg:col-span-10 lg:col-start-3">
            <p className="text-cap text-background/60">made with</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/dayse.svg" alt="Dayse" className="h-5 w-5" />
          </div>
        </Grid>
      </Container>
    </footer>
  );
}
