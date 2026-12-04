/* Opens the one consultation dialog from anywhere on the site:
     openConsultation()                                   plain
     openConsultation({ email: "you@company.com" })       from a CTA email box
     openConsultation({ service: "CFO & Advisory" })      from a service page (pre-ticked in step 3)
   The dialog itself is mounted once in the root layout (<ConsultationRoot />). */

export type ConsultOpen = { email?: string; service?: string };
type State = (ConsultOpen & { id: number; source: string; returnTo: HTMLElement | null }) | null;

let state: State = null;
let seq = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

export const consultStore = {
  subscribe(cb: () => void) {
    subs.add(cb);
    return () => {
      subs.delete(cb);
    };
  },
  get: () => state,
  close() {
    const r = state?.returnTo;
    state = null;
    emit();
    if (r && r.isConnected) setTimeout(() => r.focus(), 0);
  },
};

export function openConsultation(o: ConsultOpen = {}) {
  state = {
    ...o,
    id: ++seq,
    source: typeof location !== "undefined" ? location.pathname : "/",
    returnTo: typeof document !== "undefined" ? (document.activeElement as HTMLElement | null) : null,
  };
  emit();
}
