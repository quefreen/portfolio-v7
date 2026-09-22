"use client";

import * as React from "react";
import { Container } from "./grid";

export type InfographicItem = {
  label: string;
  value?: string;
  values?: string[];
  span?: 8 | 12;
  solutions?: SolutionItem[];
};

export type PostIt = { quote: string; tags: string[] };

export type SolutionItem = {
  title: string;
  /** 1-indexed positions of the goal columns this solution covers, e.g. [1, 2]. */
  goals: number[];
  /** Where the idea came from — each one renders as a sticky note beside the card. */
  sources?: PostIt[];
};

const TAG_COLORS: Record<string, string> = {
  interview: "#DCEAFB",
  research: "#DCEAFB",
  stakeholder: "#DCEAFB",
  motivation: "#FBDCE3",
};
const TAG_TEXT_COLORS: Record<string, string> = {
  interview: "#2A5C9A",
  research: "#2A5C9A",
  stakeholder: "#2A5C9A",
  motivation: "#B23A56",
};

/** Per-solution max width for its open post-it notes, indexed by position
    in the solutions array — see the comment at the call site. */
const POSTIT_MAX_WIDTHS: Record<number, string> = {
  0: "max-w-[320px]",
  1: "max-w-[360px]",
};

// One color per goal — reused on the goal card's handles and on every
// wire that starts from it, so a solution wired to two goals visibly
// carries two differently-colored lines instead of one ambiguous gray one.
const GOAL_COLORS = ["#FACC15", "#FFA007", "#3B82F6"];
const WIRE_GRAY = "#b9bcc3";

// react flow node-card look, lifted from the reactflow.dev hero reference
// (_ref/hero-wire-cards.html): header strip + body, soft border, faint
// shadow, translucent blur, small handle dots on the connecting edges,
// wired together with animated dashed bezier edges — same visual language
// as the reference's SVG edges-layer, just static (no drag).
const nodeCardClassName = "relative rounded-[4px] border border-[#e7e8ea] bg-white/70 backdrop-blur-sm";

const HANDLE_POSITION: Record<"left" | "right" | "top" | "bottom", string> = {
  left: "-left-[5px] top-1/2 -translate-y-1/2",
  right: "-right-[5px] top-1/2 -translate-y-1/2",
  top: "-top-[5px] left-1/2 -translate-x-1/2",
  bottom: "-bottom-[5px] left-1/2 -translate-x-1/2",
};

function NodeHandle({
  side,
  handleRef,
  color,
  colors,
}: {
  side: "left" | "right" | "top" | "bottom";
  handleRef: (el: HTMLSpanElement | null) => void;
  color?: string;
  /** A solution wired to N goals gets a dot split into N equal wedges, one
      per goal color, instead of one ambiguous solid color. */
  colors?: string[];
}) {
  const background =
    colors && colors.length > 1
      ? `conic-gradient(${colors
          .map((c, i) => `${c} ${(i / colors.length) * 100}% ${((i + 1) / colors.length) * 100}%`)
          .join(", ")})`
      : (colors?.[0] ?? color ?? "#b9bcc3");
  return (
    <span
      ref={handleRef}
      className={`absolute h-[10px] w-[10px] rounded-full ${HANDLE_POSITION[side]}`}
      style={{ background }}
    />
  );
}

function NodeCard({
  header,
  children,
  leftHandleRef,
  rightHandleRef,
  topHandleRef,
  bottomHandleRef,
  color,
  topColor,
  leftColors,
  bodyClassName = "p-sp-2",
}: {
  header?: string;
  children: React.ReactNode;
  leftHandleRef?: (el: HTMLSpanElement | null) => void;
  rightHandleRef?: (el: HTMLSpanElement | null) => void;
  topHandleRef?: (el: HTMLSpanElement | null) => void;
  bottomHandleRef?: (el: HTMLSpanElement | null) => void;
  color?: string;
  /** Overrides `color` for the top handle only — the goal card's top
      connector faces the challenge, whose wires are grey, while its right
      connector (facing solutions) stays goal-colored via `color`. */
  topColor?: string;
  /** Splits the left handle into a wedge per color — used by solution
      cards wired to more than one goal. */
  leftColors?: string[];
  bodyClassName?: string;
}) {
  return (
    <div className={nodeCardClassName}>
      {leftHandleRef && <NodeHandle side="left" handleRef={leftHandleRef} color={color} colors={leftColors} />}
      {rightHandleRef && <NodeHandle side="right" handleRef={rightHandleRef} color={color} />}
      {topHandleRef && <NodeHandle side="top" handleRef={topHandleRef} color={topColor ?? color} />}
      {bottomHandleRef && <NodeHandle side="bottom" handleRef={bottomHandleRef} color={color} />}
      {header && (
        <div className="rounded-t-[4px] border-b border-[#e7e8ea] py-2 pl-[24px] pr-3 font-mono text-[11px] font-semibold uppercase tracking-wide text-foreground">
          {header}
        </div>
      )}
      <div className={`bg-white ${header ? "rounded-b-[4px]" : "rounded-[4px]"} ${bodyClassName}`}>{children}</div>
    </div>
  );
}

function TagPill({ tag }: { tag: string }) {
  return (
    <span
      className="rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wide"
      style={{ backgroundColor: TAG_COLORS[tag] ?? "#E7E8EA", color: TAG_TEXT_COLORS[tag] ?? "#5A5D66" }}
    >
      {tag}
    </span>
  );
}

/** Sticky note, collapsed to a small tab by default so a solution with many
    sources doesn't blow out the section height. Open state is controlled by
    the parent PostItGroup, which keeps exactly one note open at a time. */
function PostItNote({
  postIt,
  maxOpenWidth = "max-w-[220px]",
  open,
  onToggle,
}: {
  postIt: PostIt;
  maxOpenWidth?: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`shrink-0 rounded-[2px] bg-[#FFF3A0] text-left transition-[width,height] ${
        open ? `w-max min-w-[160px] ${maxOpenWidth} p-sp-2` : "h-[44px] w-[44px]"
      }`}
    >
      {open && (
        <>
          <p className="font-serif text-[13px] italic leading-[1.2] text-foreground">&ldquo;{postIt.quote}&rdquo;</p>
          <div className="mt-sp-1 flex flex-wrap gap-1">
            {postIt.tags.map((tag) => (
              <TagPill key={tag} tag={tag} />
            ))}
          </div>
        </>
      )}
    </button>
  );
}

/** Keeps exactly one note open at a time — opening a small one closes
    whichever was open, so the row never has two expanded at once. Clicking
    the open note collapses it, leaving none open. */
function PostItGroup({ sources, maxOpenWidth }: { sources: PostIt[]; maxOpenWidth: string }) {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  return (
    <div className="absolute left-full top-0 z-10 ml-sp-3 flex w-max flex-nowrap items-start gap-sp-2">
      {sources.map((postIt, i) => (
        <PostItNote
          key={i}
          postIt={postIt}
          maxOpenWidth={maxOpenWidth}
          open={openIndex === i}
          onToggle={() => setOpenIndex((current) => (current === i ? null : i))}
        />
      ))}
    </div>
  );
}

type Edge = { id: string; d: string; color: string };

/** Returns the SAME setter function for a given key across renders (a ref
    callback prop that changes identity every render makes React detach +
    reattach the DOM node on every re-render — including the one `setEdges`
    itself triggers — which is how a wire can silently end up reading a
    stale/null handle). Caching the closure by key sidesteps that. */
function useStableSetter<K extends string | number>(store: React.MutableRefObject<Record<K, HTMLSpanElement | null>>) {
  const cache = React.useRef<Map<K, (el: HTMLSpanElement | null) => void>>(new Map());
  return React.useCallback(
    (key: K) => {
      let fn = cache.current.get(key);
      if (!fn) {
        fn = (el) => {
          store.current[key] = el;
        };
        cache.current.set(key, fn);
      }
      return fn;
    },
    [store]
  );
}

export function CaseInfographic({ items }: { items: InfographicItem[] }) {
  const challenge = items.find((item) => !item.values && !item.solutions);
  const goals = items.find((item) => item.values);
  const solutionsItem = items.find((item) => item.solutions);

  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const challengeHandleRef = React.useRef<HTMLSpanElement | null>(null);
  const goalTopRefs = React.useRef<Record<number, HTMLSpanElement | null>>({});
  const goalRightRefs = React.useRef<Record<number, HTMLSpanElement | null>>({});
  const solutionHandleRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});

  const getGoalTopSetter = useStableSetter(goalTopRefs);
  const getGoalRightSetter = useStableSetter(goalRightRefs);
  const getSolutionSetter = useStableSetter(solutionHandleRefs);

  const [edges, setEdges] = React.useState<Edge[]>([]);

  const computeEdges = React.useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageRect = stage.getBoundingClientRect();
    const center = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - stageRect.left + r.width / 2, y: r.top - stageRect.top + r.height / 2 };
    };
    // horizontal wires curve through a midpoint on the x axis (goal -> solution)
    const bezierH = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      const cx = (a.x + b.x) / 2;
      return `M${a.x},${a.y} C${cx},${a.y} ${cx},${b.y} ${b.x},${b.y}`;
    };
    // vertical wires curve through a midpoint on the y axis (challenge -> goal)
    const bezierV = (a: { x: number; y: number }, b: { x: number; y: number }) => {
      const cy = (a.y + b.y) / 2;
      return `M${a.x},${a.y} C${a.x},${cy} ${b.x},${cy} ${b.x},${b.y}`;
    };

    const next: Edge[] = [];

    const colorFor = (n: number) => GOAL_COLORS[(n - 1) % GOAL_COLORS.length];

    const challengeHandle = challengeHandleRef.current;
    if (challengeHandle) {
      for (const key of Object.keys(goalTopRefs.current)) {
        const n = Number(key);
        const goalTop = goalTopRefs.current[n];
        if (goalTop) next.push({ id: `challenge-goal-${key}`, d: bezierV(center(challengeHandle), center(goalTop)), color: WIRE_GRAY });
      }
    }

    if (solutionsItem?.solutions) {
      for (const solution of solutionsItem.solutions) {
        const solutionLeft = solutionHandleRefs.current[solution.title];
        if (!solutionLeft) continue;
        const to = center(solutionLeft);
        for (const g of solution.goals) {
          const goalRight = goalRightRefs.current[g];
          if (goalRight)
            next.push({ id: `goal-${g}-${solution.title}`, d: bezierH(center(goalRight), to), color: colorFor(g) });
        }
      }
    }

    setEdges(next);
  }, [solutionsItem]);

  React.useLayoutEffect(() => {
    computeEdges();
    // one more pass after the browser's first paint — covers late layout
    // shifts (web font swap, etc.) that a same-tick measurement can miss.
    const raf = requestAnimationFrame(computeEdges);
    window.addEventListener("resize", computeEdges);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", computeEdges);
    };
  }, [computeEdges]);

  return (
    <Container fluid className="mt-sp-3">
      <div
        className="w-full overflow-x-auto rounded-2xl p-sp-3"
        style={{
          backgroundImage: "radial-gradient(#d4d4d8 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      >
        <div ref={stageRef} className="relative flex flex-col items-stretch gap-sp-4 lg:flex-row lg:items-start lg:w-full">
          <svg className="pointer-events-none absolute inset-0 overflow-visible">
            {edges.map((edge) => (
              <path
                key={edge.id}
                d={edge.d}
                fill="none"
                stroke={edge.color}
                strokeWidth={2}
                strokeDasharray="5"
                className="animate-dashdraw"
              />
            ))}
          </svg>

          {/* Left column — challenge on top, business goals stacked right below it. */}
          <div className="relative z-[1] flex w-full flex-col gap-sp-3 lg:w-[300px] lg:shrink-0">
            {challenge && (
              <div className="flex flex-col gap-sp-2">
                <p className="text-cap uppercase text-muted">{challenge.label}</p>
                <NodeCard bottomHandleRef={(el) => (challengeHandleRef.current = el)}>
                  <p className="whitespace-pre-line text-p text-foreground">{challenge.value}</p>
                </NodeCard>
              </div>
            )}

            {goals?.values && (
              <div className="flex flex-col gap-sp-2">
                <p className="text-cap uppercase text-muted">{goals.label}</p>
                {goals.values.map((value, i) => {
                  const n = i + 1;
                  return (
                    <NodeCard
                      key={value}
                      header={`goal 0${n}`}
                      color={GOAL_COLORS[(n - 1) % GOAL_COLORS.length]}
                      topColor={WIRE_GRAY}
                      topHandleRef={getGoalTopSetter(n)}
                      rightHandleRef={getGoalRightSetter(n)}
                    >
                      <p className="text-p text-foreground">{value}</p>
                    </NodeCard>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right side — solutions stack in a single column starting at
              the same top as the goal list, using the full remaining
              width of the lane instead of the old narrow fixed column. */}
          {solutionsItem?.solutions && (
            <div className="relative z-[1] flex min-w-0 flex-1 flex-col gap-sp-2">
              <p className="text-cap uppercase text-muted">{solutionsItem.label}</p>
              <div className="flex flex-col gap-sp-2">
                {solutionsItem.solutions.map((solution, solutionIndex) => (
                  <div key={solution.title} className="relative w-full max-w-[336px]">
                    <NodeCard
                      leftHandleRef={getSolutionSetter(solution.title)}
                      leftColors={solution.goals.map((g) => GOAL_COLORS[(g - 1) % GOAL_COLORS.length])}
                      bodyClassName="px-sp-2 py-[48px]"
                    >
                      <p className="text-p text-foreground">{solution.title}</p>
                    </NodeCard>
                    {/* Absolutely positioned so an expanding note never affects
                        this row's flow height — that would push every card
                        below it down and leave the wire connectors, whose
                        positions are measured from the DOM, pointing at stale
                        coordinates. */}
                    {solution.sources && solution.sources.length > 0 && (
                      <PostItGroup
                        sources={solution.sources}
                        // Widened per-solution so the open note's height (driven by how
                        // many lines its quote wraps to) stays under that card's own
                        // height — measured empirically since it depends on quote length
                        // and the card's own line count (title + goal count change it).
                        maxOpenWidth={POSTIT_MAX_WIDTHS[solutionIndex] ?? "max-w-[220px]"}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
