"use client";

import { AvatarGroup, AvatarGroupTooltip } from "@/components/animate-ui/components/animate/avatar-group";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Same animated avatar group as the AI Lab project bento (ProjectCard.tsx),
// restyled for the light page and shrunk to sit beside a company name.
const initials = (name: string) => {
  const words = name.split(/\s+/).filter((w) => /^\p{L}/u.test(w));
  return (words.length > 1 ? words.map((w) => w[0]).join("") : name.replace(/[^\p{L}\d]/gu, "").slice(0, 2)).toUpperCase();
};

// Logo files live in /public/logo; a client with no entry here (or whose file
// fails to load) falls back to its initials.
const LOGOS: Record<string, string> = {
  Merck: "msd",
  "Procter & Gamble": "pg",
  AstraZeneca: "astrazeneca",
  Danone: "danone",
  Gilead: "gilead",
  Nestlé: "nestle",
  "Bristol Myers Squibb": "bms",
  Bayer: "bayer",
  Zoetis: "zoetis",
  Takeda: "takeda",
  Libbs: "libbs",
  iFood: "ifood",
  Heineken: "heineken",
  B3: "b3",
  HBO: "hbo",
  ESPN: "espn",
  Fanatee: "fanatee",
};

export function ClientAvatars({ clients }: { clients: string[] }) {
  return (
    <AvatarGroup className="h-[28px] -space-x-[9px]" aria-label={`Clients: ${clients.join(", ")}`}>
      {clients.map((client) => (
        <Avatar
          key={client}
          className="size-[28px] border-2 border-[#fafaf8] bg-zinc-200 text-[10px] font-semibold text-muted"
        >
          <AvatarImage src={`/logo/${LOGOS[client]}.svg`} alt={client} className="bg-white object-cover" />
          <AvatarFallback className="bg-transparent text-[inherit]">{initials(client)}</AvatarFallback>
          <AvatarGroupTooltip>{client}</AvatarGroupTooltip>
        </Avatar>
      ))}
    </AvatarGroup>
  );
}
