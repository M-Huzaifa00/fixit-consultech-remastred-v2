/* Which industry tab is shown. Lives outside React state on the page root, so picking an
   industry (from the tabs, the mega menu or the drawer) re-renders only <Industries>. */
import { useSyncExternalStore } from "react";

type Snap = { ind: number; fading: boolean };
const INITIAL: Snap = { ind: 0, fading: false };
let snap: Snap = INITIAL;
let timer: ReturnType<typeof setTimeout> | undefined;
const subs = new Set<() => void>();
const emit = (s: Snap) => {
  snap = s;
  subs.forEach((f) => f());
};

export const industryStore = {
  subscribe(cb: () => void) {
    subs.add(cb);
    return () => {
      subs.delete(cb);
    };
  },
  get: () => snap,
  /* Fade the panel out (120ms), swap, fade back in. */
  pick(i: number) {
    if (i === snap.ind && !snap.fading) return;
    emit({ ind: snap.ind, fading: true });
    clearTimeout(timer);
    timer = setTimeout(() => emit({ ind: i, fading: false }), 120);
  },
  /* Select without the fade, e.g. from a service page just before navigating to /#industries. */
  preset(i: number) {
    clearTimeout(timer);
    if (i !== snap.ind || snap.fading) emit({ ind: i, fading: false });
  },
};

export function useIndustry() {
  return useSyncExternalStore(industryStore.subscribe, industryStore.get, () => INITIAL);
}
