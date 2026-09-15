import { Container, Grid } from "./grid";
import { noWidow } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

const items = [
  {
    id: "1",
    title: "Dissected the journeys before proposing anything.",
    paragraphs: [
      "I recorded usage sessions across the system's main processes and walked the journeys looking for the touchpoints where people stalled, made mistakes or gave up. The exam request came out worst by a distance, and it was the one I mapped decision by decision.",
      "I did not take stakeholders a proposal. I took them what I had found: where it hurt, where it did not, and what it cost to get something wrong near the end.",
      "I framed it as cognitive load, through Hick and Miller, because that was the argument that survives a room where nobody works in design. Decision time grows with every option, and working memory holds seven items or so, not 71. They reached the conclusion themselves, which is the only way a reframe holds when the person who paid for the brief is in the room.",
    ],
  },
  {
    id: "2",
    title: "Cut the form where the content already divided.",
    paragraphs: [
      "I did not choose the number three. The 71 fields already formed three clinical sections, and medical content cannot be cut mid-section without losing meaning. A dosage field separated from the exam that justifies it becomes a data entry error, not a simplification.",
      "Reading the seam that was already there beat any split I could have invented. The 71 field screen became blocks of around 24.",
    ],
  },
  {
    id: "3",
    title: "Let a request exist half finished.",
    paragraphs: [
      "This is the change that fixed the original pain, and it is not about steps. Before, a request either existed or it did not: submitted, or lost. I made partial completion a legitimate state of the system, held against the request itself, and added an incomplete marker in the request list so that state was visible to the person filling it in and to the person chasing it.",
      "An error near the end now cost a block instead of a form, and interrupted work became a queue item rather than a write off. None of it needed new backend. The ability to hold a pending request already existed in the legacy system and had never been surfaced in the interface.",
    ],
  },
  {
    id: "4",
    title: "Tested with the group most likely to reject it.",
    paragraphs: [
      "I built a whitelabel version of the flow, no brand and no product context, to isolate cognitive load as the only variable. In healthcare a designer does not speak to patients, so I took it to the PO and to customer service. I chose customer service deliberately. They run the system every day, and they were the group with the best chance of rejecting what I was about to ship.",
      "They rejected it. They did not need steps at all. Every one of them was a toll on a task their hands already knew by heart. The split that rescued a doctor filing five requests a week punished the people filing fifty a day, and those were the people touching the system most. The mistake was not in the execution, it was in the premise. I had treated load as though it meant the same thing to everyone.",
    ],
  },
  {
    id: "5",
    title: "Matched depth to fluency rather than to the form.",
    paragraphs: [
      "Steps stayed on the external, infrequent journeys, where nobody has the form memorised. Heavy users kept a single screen, now with progressive disclosure, so fields appear as earlier answers make them relevant. Lower visible load, without the page to page toll.",
      "One product, two rhythms.",
    ],
  },
  {
    id: "6",
    title: "Used MUI as the field reference to free up engineering.",
    paragraphs: [
      "Material UI is heavily documented and close to the design system MSD already ran in its CMS. Even without React in the delivery, it spared me drawing fields from scratch and gave engineering a track running alongside mine. They worked through field states while I worked through journeys, instead of waiting for my design to close.",
    ],
  },
];

export function CaseWhatIDid() {
  return (
    <Container className="mt-sp-5">
      <Grid>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <p className="w-full text-cap uppercase text-foreground">What I did</p>
          <Accordion type="single" collapsible className="w-full">
            {items.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="w-full border-zinc-300">
                <AccordionTrigger className="gap-sp-2 py-sp-2 text-foreground hover:no-underline">
                  <span className="flex items-baseline gap-2">
                    <span className="text-cap text-muted">{item.id.padStart(2, "0")}</span>
                    <span className="text-h3 font-[470]!">{noWidow(item.title)}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent className="flex flex-col gap-sp-2 pb-sp-2 text-p text-foreground lg:max-w-[70%]">
                  {item.paragraphs.map((paragraph, i) => (
                    <p key={i}>{noWidow(paragraph)}</p>
                  ))}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Grid>
    </Container>
  );
}
