"use client";

import { createContext, useContext, type CSSProperties, type SVGProps } from "react";
import { I } from "./data";

/* ---------- inline style helper ----------
   Lets us keep the design's inline styles exactly as written, e.g.
   css("display: flex; gap: 6px; --d: 1"). Parsed once, then cached. */
const cache = new Map<string, CSSProperties>();
export function css(str: string): CSSProperties {
  const hit = cache.get(str);
  if (hit) return hit;
  const out: Record<string, string> = {};
  for (const decl of str.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    const val = decl.slice(i + 1).trim();
    if (!prop) continue;
    const key = prop.startsWith("--") ? prop : prop.replace(/-([a-z])/g, (_, c: string) => c.toUpperCase());
    out[key] = val;
  }
  cache.set(str, out as CSSProperties);
  return out as CSSProperties;
}

/* ---------- icons ---------- */
type IcoProps = { d: string; className?: string; style?: CSSProperties } & Omit<SVGProps<SVGSVGElement>, "d">;
export function Ico({ d, className = "fx-i", style, ...rest }: IcoProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" style={style} {...rest}>
      <path d={d} />
    </svg>
  );
}

export function Stars({ size, ...rest }: { size?: number } & React.HTMLAttributes<HTMLSpanElement>) {
  const st = size ? { width: size, height: size } : undefined;
  return (
    <span className="fx-stars" {...rest}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} className="fx-star" viewBox="0 0 24 24" style={st}>
          <path d={I.star} />
        </svg>
      ))}
    </span>
  );
}

export const Arrow = ({ className = "fx-i fx-i-s fx-arr" }: { className?: string }) => <Ico d={I.arrow} className={className} />;

/* ---------- page-wide context ----------
   Actions only, and the value never changes, so using it never re-renders a section.
   Pause motion lives in lib/motion (useMotionPaused), the industry tab in industryStore. */
export type FxCtx = {
  openForm: (prefill?: string) => void;
  openDrawer: () => void;
  pickInd: (i: number) => void;
};

export const FxContext = createContext<FxCtx | null>(null);
export function useFx() {
  const c = useContext(FxContext);
  if (!c) throw new Error("useFx must be used inside <FixitHome>");
  return c;
}
