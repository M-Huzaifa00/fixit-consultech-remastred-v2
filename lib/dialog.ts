import type { KeyboardEvent } from "react";

const FOCUSABLE =
  'button:not([disabled]):not([tabindex="-1"]), a[href]:not([tabindex="-1"]), input:not([type="hidden"]):not([tabindex="-1"]):not([disabled]), select:not([disabled]), textarea:not([disabled])';

/* Keyboard handling for a modal dialog: Esc closes it, and Tab / Shift+Tab wrap around inside
   the panel so focus never leaves the dialog. Put it on the dialog's backdrop. Elements that are
   not rendered (display:none, e.g. a hidden form step) are skipped. */
export function dialogKeyDown(e: KeyboardEvent<HTMLElement>, panelSelector: string, close: () => void) {
  if (e.key === "Escape") {
    e.stopPropagation();
    close();
    return;
  }
  if (e.key !== "Tab") return;
  const box = e.currentTarget.querySelector(panelSelector);
  if (!box) return;
  const f = Array.from(box.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.getClientRects().length > 0);
  if (!f.length) return;
  const first = f[0];
  const last = f[f.length - 1];
  const active = document.activeElement;
  if (e.shiftKey && (active === first || !box.contains(active))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || !box.contains(active))) {
    e.preventDefault();
    first.focus();
  }
}
