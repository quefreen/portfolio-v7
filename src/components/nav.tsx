"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Container } from "./grid";
import { GooeyNav } from "./ui/gooey-nav";
import { ArrowUpRightIcon } from "./ui/arrow-up-right-icon";
import { CopyEmailButton } from "./ui/copy-email-button";
import { FooterEmailLink } from "./ui/footer-email-link";

const mainLinks = [
  { label: "cases", href: "/#cases" },
  { label: "AI Lab", href: "/lab" },
  { label: "about", href: "/about" },
];

const CASES_INDEX = 0;
const AI_LAB_INDEX = 1;
const ABOUT_INDEX = 2;

const maltaTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Malta",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

// Live local time in Malta, next to the "in" link — starts null (rendered
// server-side, no timezone) so hydration matches, then fills in on mount
// and re-renders once a minute.
function MaltaTime({ className }: { className?: string }) {
  const [time, setTime] = React.useState<string | null>(null);

  React.useEffect(() => {
    const update = () => setTime(`${maltaTimeFormatter.format(new Date())} MLT`);
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;

  return <p className={className}>{time}</p>;
}

const rightLinks = [
  {
    label: "in",
    href: "https://www.linkedin.com/in/quefreen/",
    target: "_blank",
    rel: "noopener noreferrer",
    icon: (
      <div className="flex size-4 items-center justify-center">
        <ArrowUpRightIcon size={14} />
      </div>
    ),
    labelClassName: "gap-1 pr-4",
  },
  {
    label: "CV",
    href: "/Quefreen_product_designer.pdf",
    download: true,
    icon: (
      <div className="flex size-4 items-center justify-center">
        <Download size={14} />
      </div>
    ),
    labelClassName: "gap-1 pr-4 text-[14px]",
  },
];

export function Nav() {
  const pathname = usePathname();
  const onLab = pathname?.startsWith("/lab");
  const onCase = pathname?.startsWith("/cases");
  const onAbout = pathname?.startsWith("/about");
  const activeIndex = onLab ? AI_LAB_INDEX : onCase ? CASES_INDEX : onAbout ? ABOUT_INDEX : undefined;

  const [open, setOpen] = React.useState(false);

  // Closes on route change (a nav link click, or browser back/forward) —
  // GooeyNav's onChange alone only fires for the item clicked, not for
  // navigation triggered any other way.
  React.useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Background page content shouldn't scroll behind the fullscreen overlay.
  React.useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="w-full">
      {/* The shared Container itself (non-fluid) already IS the content
          container's own width (1264px, the span-12 law) with zero side
          padding baked in — no need to reinvent it with a raw max-w-desktop
          div (that utility is the old 1344px token, not what Container
          actually resolves to since the min()-based fix). */}
      <Container className="flex items-center justify-between py-5">
        <Link href="/" className="flex items-center gap-sp-1">
          <p className="text-p font-semibold text-foreground">quef</p>
          {/* nowrap — at mobile width, next to the hamburger button, this
              flex row has just enough room to shrink-wrap "product
              designer" onto its own second line instead of stretching the
              row; nowrap keeps it one line, to the right of "quef". */}
          <p className="whitespace-nowrap text-p text-muted">product designer</p>
        </Link>

        {/* Desktop — unchanged, just now explicitly lg-only (was already
            the only breakpoint this fit in, just without a class saying so). */}
        <div className="hidden items-center gap-6 lg:flex">
          <GooeyNav
            items={mainLinks}
            activeColor="#FF3E02"
            defaultValue={-1}
            value={activeIndex ?? -1}
          />
          {/* Stands apart on purpose — copies the email, doesn't navigate. */}
          <CopyEmailButton />
          {/* cv/in leave the site — no click-selected/orange state to keep, unlike the in-page nav items */}
          <GooeyNav
            items={rightLinks}
            activeColor="#FF3E02"
            value={-1}
            restTextClassName="text-muted hover:text-[#0963BD]"
          />
          <MaltaTime className="text-cap font-light text-muted" />
        </div>

        {/* Mobile/tablet trigger — the inline row above has nowhere to go
            below lg (5+ items, no wrap-friendly layout), so it collapses
            behind a fullscreen overlay instead. */}
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex size-10 items-center justify-center text-foreground lg:hidden"
        >
          <Menu size={22} />
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] flex flex-col bg-foreground lg:hidden"
          >
            <Container className="flex items-center justify-between py-5">
              <Link href="/" className="flex items-center gap-sp-1">
                <p className="text-p font-semibold text-background">quef</p>
                <p className="whitespace-nowrap text-p text-background/70">product designer</p>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex size-10 items-center justify-center text-background"
              >
                <X size={22} />
              </button>
            </Container>

            {/* Plain text list, not GooeyNav's pill — a fullscreen menu
                reads as a menu on its own; it doesn't need the pill/corner-
                mask treatment that exists elsewhere to separate the nav
                from ordinary page content. Fixed gap-6 for every item
                (including email) instead of GooeyNav's active-seam
                spacing, which collapses inactive neighbors together. */}
            <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4">
              {mainLinks.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-[28px]",
                    i === activeIndex ? "text-[#FF3E02]" : "text-background hover:text-background",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              <FooterEmailLink className="text-[28px]" restColor="#fafaf8" hoverColor="#fafaf8" />
              <a
                href={rightLinks[0].href}
                target={rightLinks[0].target}
                rel={rightLinks[0].rel}
                className="flex items-center gap-1.5 text-[28px] text-background hover:text-background"
              >
                {rightLinks[0].label}
                <ArrowUpRightIcon size={24} />
              </a>
              <MaltaTime className="text-cap font-light text-background/70" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
