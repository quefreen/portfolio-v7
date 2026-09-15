"use client";

import * as React from "react";
import { Container, Grid } from "./grid";

/**
 * Ported from portfoliov3's "broken-map UX audit" — a Baymard-style
 * annotated sitemap. Two toggleable trees (legacy nav vs. the shipped
 * architecture), each node that caused/fixed a problem carries a pin;
 * clicking it opens a post-it with the finding. Self-contained CSS (the
 * `.lsm` scope) since this is a diagram with its own visual register —
 * dashed red/green borders and post-it notes read as an audit artifact,
 * not another content card, so it's left deliberately apart from the
 * page's sharp-corner/CornerMasks language instead of forced into it.
 */
const SITEMAP_CSS = `
.lsm{--bg-dark:#828282;--bg-light:#f5f5f5;--text-light:#fff;--text-dark:#222;--line-color:#111;--dashed-red:#cc4444;--dashed-green:#3a9d5d;--node-width:150px;--node-height:55px;--vertical-line-offset:-12px;display:flex;justify-content:center;overflow:visible;padding:8px 0;font-family:inherit}
.lsm .pin{position:absolute;top:-11px;right:-11px;width:24px;height:24px;border-radius:50%;background:#111;color:#fff;font-size:13px;font-weight:700;line-height:1;display:flex;align-items:center;justify-content:center;border:2px solid #fff;cursor:pointer;padding:0;z-index:6;transition:transform .15s}
.lsm .pin:hover{transform:scale(1.12)}
.lsm .pin.is-active{background:#333}
.lsm .pin .pin-ico{height:13px;width:auto;filter:invert(1)}
.lsm .postit{position:absolute;top:32px;left:50%;transform:translateX(-50%);width:236px;background:#FFFBE0;color:#222;border:1px solid rgba(0,0,0,.12);border-radius:4px;padding:24px;text-align:left;font-weight:400;z-index:30;cursor:default;display:flex;flex-direction:column;gap:12px}
.lsm .postit .pt{font-size:20px;font-weight:700;line-height:1.25;margin:0}
.lsm .postit .pd{font-size:16px;line-height:1.45;margin:0;color:#333}
.lsm .postit .ptags{display:flex;flex-wrap:wrap;gap:6px}
.lsm .postit .ptag{font-size:12px;font-weight:600;line-height:1;padding:5px 9px;border-radius:999px;background:rgba(0,0,0,.06);color:#444}
.lsm .node{width:var(--node-width);min-height:var(--node-height);display:flex;align-items:center;justify-content:flex-start;padding:16px;border-radius:12px;font-size:15px;font-weight:600;box-sizing:border-box;position:relative;z-index:2;transition:transform .2s,box-shadow .2s}
.lsm .node.dark{background:var(--bg-dark);color:var(--text-light);border:2px solid var(--bg-dark)}
.lsm .level-1-container .node.dark{height:72px;justify-content:center;text-align:center}
.lsm .node.light{background:var(--bg-light);color:var(--text-dark);border:2px solid var(--line-color)}
.lsm .node.dashed-red{border:2px dashed var(--dashed-red);background:#fdf6f6}
.lsm .node.dark.dashed-red{color:var(--text-dark)}
.lsm .node.dashed-green{border:2px dashed var(--dashed-green);background:#f1faf3}
.lsm .node.dark.dashed-green{color:var(--text-dark)}
.lsm .has-children>.node{cursor:pointer}
.lsm .node.flagged{cursor:pointer}
.lsm .node.is-open{z-index:50}
.lsm .has-children>.node:hover{transform:translateY(-2px)}
.lsm .branch>.node::before{content:'';position:absolute;top:-5px;left:50%;transform:translateX(-50%);width:10px;height:10px;background:var(--line-color);border-radius:50%;z-index:3}
.lsm .child-wrapper .node::before{content:'';position:absolute;left:-5px;top:50%;transform:translateY(-50%);width:10px;height:10px;background:var(--line-color);border-radius:50%;z-index:3}
.lsm .root-branch>.node::before{display:none}
.lsm .child-wrapper .node.dashed-red::before{background:var(--dashed-red)}
.lsm .child-wrapper .node.dashed-green::before{background:var(--dashed-green)}
.lsm .sitemap{display:flex;flex-direction:column;align-items:center}
.lsm .branch{display:flex;flex-direction:column;align-items:center;position:relative;padding-top:30px}
.lsm .vertical-drop{position:absolute;top:0;left:50%;transform:translateX(-50%);width:2px;height:30px;background:var(--line-color)}
.lsm .children-vertical::after{content:'';position:absolute;left:50%;transform:translateX(-50%);top:-44px;width:2px;height:27px;background:var(--line-color)}
.lsm .level-1-container{display:flex;gap:40px;position:relative;padding-top:24px}
.lsm .root-branch::after{content:'';position:absolute;left:50%;bottom:-24px;transform:translateX(-50%);width:2px;height:24px;background:var(--line-color)}
.lsm .level-1-container>*::before{content:'';position:absolute;top:0;right:50%;left:-20px;border-top:2px solid var(--line-color)}
.lsm .level-1-container>*::after{content:'';position:absolute;top:0;left:50%;right:-20px;border-top:2px solid var(--line-color)}
.lsm .level-1-container>:first-child::before{display:none}
.lsm .level-1-container>:last-child::after{display:none}
.lsm .children-vertical{display:flex;flex-direction:column;width:var(--node-width);position:relative;margin-top:30px;overflow:visible}
.lsm .children-vertical.collapsed{display:none}
.lsm .children-vertical::before{content:'';position:absolute;top:-19px;left:var(--vertical-line-offset);width:calc(50% + 12px);height:19px;border-top:2px solid var(--line-color);border-left:2px solid var(--line-color);border-top-left-radius:12px}
.lsm .child-wrapper{position:relative;width:100%;margin-bottom:20px}
.lsm .child-wrapper::before{content:'';position:absolute;top:0;bottom:-20px;left:var(--vertical-line-offset);border-left:2px solid var(--line-color)}
.lsm .child-wrapper::after{content:'';position:absolute;top:50%;left:var(--vertical-line-offset);width:calc(var(--vertical-line-offset) * -1);border-top:2px solid var(--line-color)}
.lsm .child-wrapper:last-child::before{bottom:50%;border-bottom:2px solid var(--line-color);border-bottom-left-radius:12px;width:calc(var(--vertical-line-offset) * -1)}
.lsm .child-wrapper:last-child::after{display:none}
@media (max-width:991px){
  .lsm{overflow-x:visible}
  .lsm .level-1-container{flex-direction:column;gap:20px;align-items:center;padding-top:30px}
  .lsm .level-1-container>*::before,.lsm .level-1-container>*::after{display:none}
}
`;

type Note = { t: string; d: string; tags: string[] };

// Problems flagged on the legacy map. Index = pin number.
const PROBLEMS: Note[] = [
  { t: "Competing taxonomy", d: "Duplicate menu items blur the right path and weaken scent.", tags: ["Navigation", "Findability"] },
  { t: "A flat investor section", d: "One flat level with no grouping by intent, so users scan and guess.", tags: ["Information Architecture", "Investors"] },
  { t: "Filings as a black hole", d: "Filings buried in a long list; the year is hard to read and reaching anything needs tab switching.", tags: ["Findability", "Filings"] },
  { t: "A media trap", d: "Press releases show instead of a media kit, risking the wrong logo going public.", tags: ["Media", "Brand risk"] },
  { t: "Evidence split from the product", d: "The product sat apart from its Publications, forcing backtracking mid validation.", tags: ["Science", "Navigation"] },
  { t: "No task based orientation", d: "Organized by department, not user journeys, causing backtracking and external search.", tags: ["Information Architecture", "Strategy"] },
];

// Improvements flagged on the new map. Index = pin number.
const NEW_NOTES: Note[] = [
  { t: "Two explicit routes for financials", d: "Cards split Quarterly Results from SEC Filings, with microcopy naming what each one is.", tags: ["Financials", "Findability"] },
  { t: "Stock as passive information", d: "Price and ticker show as a widget and shortcut rather than a task, cutting clicks.", tags: ["Stock", "Efficiency"] },
  { t: "Press releases that filter fast", d: "Investors and analysts skip endless scrolling. A year dropdown, category filters, and keyword search surface the exact release fast.", tags: ["Findability", "Efficiency"] },
  { t: "Evidence reunited with the product", d: "Scientific meetings and development programs are grouped and linked from the product page, instead of stranded in a separate section.", tags: ["Science", "Navigation"] },
  { t: "Explicit filters and labels", d: "Phase, population, and study type cut ambiguity and raised single ease scores.", tags: ["Findability", "Research"] },
];

function FlagPin({
  n,
  note,
  active,
  onToggle,
}: {
  n: number;
  note: Note;
  active: boolean;
  onToggle: (n: number) => void;
}) {
  return (
    <>
      <button
        type="button"
        className={`pin${active ? " is-active" : ""}`}
        aria-label={note.t}
        aria-expanded={active}
        onClick={(e) => {
          e.stopPropagation();
          onToggle(n);
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/info.svg" alt="" aria-hidden className="pin-ico" />
      </button>
      {active && (
        <div className="postit" role="dialog" onClick={(e) => e.stopPropagation()}>
          <p className="pt">{note.t}</p>
          <p className="pd">{note.d}</p>
          <div className="ptags">
            {note.tags.map((tag) => (
              <span key={tag} className="ptag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

type ColChild = { label: React.ReactNode; dashedRed?: boolean; dashedGreen?: boolean; flag?: number };

function SitemapColumn({
  title,
  titleFlag,
  titleDashedGreen,
  children,
  activeFlag,
  onFlag,
  notes = PROBLEMS,
}: {
  title: React.ReactNode;
  titleFlag?: number;
  titleDashedGreen?: boolean;
  children: ColChild[];
  activeFlag: number | null;
  onFlag: (n: number) => void;
  notes?: Note[];
}) {
  return (
    <div className="branch has-children">
      <div className="vertical-drop" />
      <div
        className={`node dark${titleDashedGreen ? " dashed-green" : ""}${titleFlag ? " flagged" : ""}${titleFlag && activeFlag === titleFlag ? " is-open" : ""}`}
        onClick={titleFlag ? (e) => { e.stopPropagation(); onFlag(titleFlag); } : undefined}
      >
        {title}
        {titleFlag && <FlagPin n={titleFlag} note={notes[titleFlag - 1]} active={activeFlag === titleFlag} onToggle={onFlag} />}
      </div>
      <div className="children-vertical">
        {children.map((c, i) => (
          <div key={i} className="child-wrapper">
            <div
              className={`node light${c.dashedRed ? " dashed-red" : ""}${c.dashedGreen ? " dashed-green" : ""}${c.flag ? " flagged" : ""}${c.flag && activeFlag === c.flag ? " is-open" : ""}`}
              onClick={c.flag ? (e) => { e.stopPropagation(); onFlag(c.flag!); } : undefined}
            >
              {c.label}
              {c.flag && <FlagPin n={c.flag} note={notes[c.flag - 1]} active={activeFlag === c.flag} onToggle={onFlag} />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LegacySitemap() {
  const [activeFlag, setActiveFlag] = React.useState<number | null>(null);
  const onFlag = (n: number) => setActiveFlag((p) => (p === n ? null : n));

  React.useEffect(() => {
    const close = () => setActiveFlag(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  return (
    <div className="lsm">
      <style>{SITEMAP_CSS}</style>
      <div className="sitemap">
        <div className="branch root-branch" style={{ paddingTop: 0 }}>
          <div className="node dark" style={{ justifyContent: "center" }}>
            Home
          </div>
        </div>

        <div className="level-1-container">
          <SitemapColumn
            title="Company"
            titleFlag={1}
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Overview", dashedRed: true },
              { label: "Management Team" },
              { label: "Board of Directors" },
            ]}
          />

          <SitemapColumn
            title="Product"
            titleFlag={5}
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Overview", dashedRed: true },
              { label: "Clinical Trials" },
              { label: "Expanded Access" },
            ]}
          />

          <div className="branch">
            <div className="vertical-drop" />
            <div className="node dark dashed-red">Research &amp; Development</div>
          </div>

          <div className="branch">
            <div className="vertical-drop" />
            <div
              className={`node dark dashed-red flagged${activeFlag === 6 ? " is-open" : ""}`}
              onClick={(e) => { e.stopPropagation(); onFlag(6); }}
            >
              Partnering
              <FlagPin n={6} note={PROBLEMS[5]} active={activeFlag === 6} onToggle={onFlag} />
            </div>
          </div>

          <SitemapColumn
            title={<>Media &amp; Publications</>}
            titleFlag={4}
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Press Releases" },
              { label: "Events" },
              { label: "In the news" },
              { label: <>Publications and<br />Presentations</> },
            ]}
          />

          <SitemapColumn
            title="Investors"
            titleFlag={2}
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Overview", dashedRed: true },
              { label: "Presentations and Events", dashedRed: true },
              { label: "Stock Information", dashedRed: true },
              { label: "Analyst Coverage", dashedRed: true },
              { label: "SEC Filings", dashedRed: true, flag: 3 },
              { label: "Corporate Governance", dashedRed: true },
              { label: "FAQ", dashedRed: true },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

function NewSitemap() {
  const [activeFlag, setActiveFlag] = React.useState<number | null>(null);
  const onFlag = (n: number) => setActiveFlag((p) => (p === n ? null : n));

  React.useEffect(() => {
    const close = () => setActiveFlag(null);
    window.addEventListener("click", close);
    return () => window.removeEventListener("click", close);
  }, []);

  return (
    <div className="lsm">
      <style>{SITEMAP_CSS}</style>
      <div className="sitemap">
        <div className="branch root-branch" style={{ paddingTop: 0 }}>
          <div className="node dark" style={{ justifyContent: "center" }}>
            Investor Hub
          </div>
        </div>

        <div className="level-1-container">
          <div className="branch">
            <div className="vertical-drop" />
            <div
              className={`node dark dashed-green flagged${activeFlag === 3 ? " is-open" : ""}`}
              onClick={(e) => { e.stopPropagation(); onFlag(3); }}
            >
              Press Releases
              <FlagPin n={3} note={NEW_NOTES[2]} active={activeFlag === 3} onToggle={onFlag} />
            </div>
          </div>

          <SitemapColumn
            title={<>Events and<br />Presentations</>}
            titleFlag={4}
            titleDashedGreen
            notes={NEW_NOTES}
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Events Calendar" },
              { label: "Investor Days" },
              { label: <>Scientific &amp;<br />Medical Meetings</>, dashedGreen: true, flag: 5 },
              { label: "Development Programs" },
            ]}
          />

          <SitemapColumn
            title="Stock"
            titleFlag={2}
            titleDashedGreen
            notes={NEW_NOTES}
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Stock Price" },
              { label: "Charts" },
              { label: "Historical Prices" },
              { label: "Analyst Coverage" },
            ]}
          />

          <SitemapColumn
            title="Financials"
            titleFlag={1}
            titleDashedGreen
            notes={NEW_NOTES}
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Quarterly Results" },
              { label: "Annual Reports" },
              { label: "SEC Filings" },
            ]}
          />

          <SitemapColumn
            title="Governance"
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Governance Documents" },
              { label: "Leadership Team" },
              { label: "Committee Composition" },
            ]}
          />

          <SitemapColumn
            title="Resources"
            activeFlag={activeFlag}
            onFlag={onFlag}
            children={[
              { label: "Investor FAQs" },
              { label: "Information Request" },
              { label: "Investor Contacts" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

export function AuditTabs() {
  const [tab, setTab] = React.useState<"legacy" | "new">("legacy");
  const tabs = [
    ["legacy", "Legacy navigation"],
    ["new", "New architecture"],
  ] as const;
  return (
    <div className="w-full">
      <div className="flex justify-center pb-sp-2">
        <div className="inline-flex items-center gap-1 rounded-lg bg-zinc-100 p-1">
          {tabs.map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setTab(k)}
              className={`rounded-md px-4 py-2 text-cap font-medium transition ${
                tab === k ? "bg-white text-foreground shadow-sm" : "text-muted hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="w-full overflow-x-auto">{tab === "legacy" ? <LegacySitemap /> : <NewSitemap />}</div>
    </div>
  );
}

export function CaseCormedixArchitecture() {
  return (
    <Container className="mt-sp-5">
      <Grid>
        <div className="col-span-4 flex flex-col items-start gap-sp-2 md:col-span-8 lg:col-span-10 lg:col-start-2">
          <div className="flex flex-col items-start gap-2">
            <p className="w-full text-cap uppercase text-foreground">Interactive architecture</p>
            <p className="text-h3 text-foreground">Click a flagged node to see what changed.</p>
          </div>
          <p className="text-p text-foreground">
            The legacy map on the left mirrored internal departments; every dashed-red node is a
            place that cost users a click, a filter, or their trust. Switch to the new map to see
            what replaced each one.
          </p>
          <AuditTabs />
        </div>
      </Grid>
    </Container>
  );
}
