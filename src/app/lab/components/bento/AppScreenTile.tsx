"use client";

import { memo, useEffect, useState } from "react";
import { ArrowDownLeft, ArrowUpRight, CreditCard, Eye, EyeOff, LayoutGrid, RefreshCw } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { CornerMasks } from "@/components/ui/corner-masks";
import type { EngineParams } from "../../useShaderEngine";
import { ShaderSurface } from "./ShaderSurface";

const ACTIONS = [
  { icon: ArrowUpRight, label: "Send" },
  { icon: ArrowDownLeft, label: "Receive" },
  { icon: CreditCard, label: "Buy" },
  { icon: LayoutGrid, label: "More" },
];

const TRANSACTIONS = [
  { icon: ArrowUpRight, title: "Send", subtitle: "To : bc1qxy", amount: "-0.0021", fiat: "= $ 57.07" },
  { icon: ArrowUpRight, title: "Send", subtitle: "To : bc1qxy", amount: "-0.05", fiat: "= $ 1357.92" },
  { icon: ArrowDownLeft, title: "Receive", subtitle: "From : wb2dkxy", amount: "+0.0835", fiat: "= $ 2,267.74" },
  { icon: RefreshCw, title: "Swap", subtitle: "To : TWT (Pancake swap)", amount: "-0.1", fiat: "= 271.59" },
];

const TARGET_BALANCE = 12482.35;

// paramsRef is a stable ref and the only prop — memoizing skips re-render
// on every page-level state change (e.g. the hero drag); the ShaderSurface
// inside keeps animating regardless, since it reads paramsRef.current
// imperatively rather than through React props.
function AppScreenTileImpl({ paramsRef }: { paramsRef: React.RefObject<EngineParams> }) {
  const [balance, setBalance] = useState(0);
  const [hidden, setHidden] = useState(false);

  // Rolls up once on mount instead of continuously ticking, so the digits
  // animate as a load-in reveal rather than an ongoing live counter.
  useEffect(() => {
    const id = setTimeout(() => setBalance(TARGET_BALANCE), 300);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="bento-item bento-screen" style={{ gridArea: "screen" }}>
      <div className="bento-screen-banner">
        <ShaderSurface paramsRef={paramsRef} panOffset={{ x: -0.5, y: 0.4 }} mirrorExternalStyle />
        <div className="bento-screen-notch" aria-hidden="true" />
      </div>

      <div className="bento-screen-counter">
        <span className="bento-screen-counter-label">Main wallet</span>
        <div className="bento-screen-counter-row">
          {hidden ? (
            <span className="bento-screen-counter-value bento-screen-counter-masked">••••••</span>
          ) : (
            <AnimatedCounter
              value={balance}
              decimals={2}
              prefix="$"
              duration={0.9}
              className="bento-screen-counter-value"
            />
          )}
          <button
            type="button"
            className="bento-screen-eye-btn"
            onClick={() => setHidden((h) => !h)}
            aria-label={hidden ? "Show balance" : "Hide balance"}
          >
            {hidden ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      <div className="bento-screen-actions">
        {ACTIONS.map(({ icon: Icon, label }) => (
          <div key={label} className="bento-screen-action">
            <span className="bento-screen-action-icon">
              <Icon size={20} />
            </span>
            <span className="bento-screen-action-label">{label}</span>
          </div>
        ))}
      </div>

      <div className="bento-screen-divider" aria-hidden="true" />

      <div className="bento-screen-tx-section">
        <p className="bento-screen-tx-date">Today</p>
        <ul className="bento-screen-tx-list">
          {TRANSACTIONS.map((tx, i) => (
            <li key={i} className="bento-screen-tx-row">
              <div className="bento-screen-tx-left">
                <span className="bento-screen-tx-icon">
                  <tx.icon size={16} />
                </span>
                <div className="bento-screen-tx-text">
                  <span className="bento-screen-tx-title">{tx.title}</span>
                  <span className="bento-screen-tx-subtitle">{tx.subtitle}</span>
                </div>
              </div>
              <div className="bento-screen-tx-right">
                <span className="bento-screen-tx-amount">{tx.amount}</span>
                <span className="bento-screen-tx-fiat">{tx.fiat}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <CornerMasks fill="var(--bg-color)" corners={["lt", "rt"]} size={50} />
    </div>
  );
}

export const AppScreenTile = memo(AppScreenTileImpl);
