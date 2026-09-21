import { Container, Grid } from "./grid";
import { noWidow } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export type WhatIDidItem = {
  title: string;
  paragraphs: string[];
};

export function CaseWhatIDid({
  eyebrow = "What I did",
  items,
}: {
  eyebrow?: string;
  items: WhatIDidItem[];
}) {
  return (
    <Container className="mt-sp-5">
      {/* Same structure as case-challenge.tsx: caption (span 4, left) +
          content (span 8, right, col-start-5) — not stacked in one
          shared column. */}
      <Grid>
        <p className="col-span-4 text-cap uppercase text-foreground">{eyebrow}</p>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-8 lg:col-start-5">
          <Accordion type="single" collapsible className="w-full">
            {items.map((item, i) => {
              const id = String(i + 1);
              return (
                <AccordionItem key={item.title} value={id} className="w-full border-zinc-300">
                  <AccordionTrigger className="gap-sp-2 py-sp-2 text-foreground hover:no-underline">
                    <span className="flex items-baseline gap-2">
                      <span className="text-cap text-muted">{id.padStart(2, "0")}</span>
                      <span className="text-h3 font-[470]!">{noWidow(item.title)}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="flex flex-col gap-sp-2 pb-sp-2 text-p text-foreground lg:max-w-[70%]">
                    {item.paragraphs.map((paragraph, j) => (
                      <p key={j}>{noWidow(paragraph)}</p>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </Grid>
    </Container>
  );
}
