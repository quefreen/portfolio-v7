"use client";

import { getThreeEffect, threeEffects } from "../../three3d";
import { use3DStore } from "../../use3DStore";
import { SchemaField } from "./SchemaField";

// The active 3D effect's own controls (Material / Paint / Lights for the
// daisy's Painted Shader), rendered with the same fields as the 2D tab.
export default function Effect3DControls() {
  const storeEffectId = use3DStore((s) => s.effectId);
  const def = getThreeEffect(storeEffectId) ?? threeEffects[0]; // guard stale ids
  const effectId = def.id;
  const params = use3DStore((s) => s.params[effectId]) ?? {};
  const setParam = use3DStore((s) => s.setParam);

  return (
    <>
      {def.groups.map((g) => (
        <div key={g.title} className="control-subgroup">
          <div className="control-group-title">{g.title}</div>
          {g.controls.map((c) => (
            <SchemaField
              key={c.key}
              def={c}
              value={params[c.key] ?? c.default}
              onChange={(v) => setParam(effectId, c.key, v)}
            />
          ))}
        </div>
      ))}
    </>
  );
}
