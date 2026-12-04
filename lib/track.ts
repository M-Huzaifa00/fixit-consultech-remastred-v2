/* Analytics events. Pushes to window.dataLayer (Google Tag Manager / GA4) when the site has one,
   and does nothing otherwise. Never pass personal data (names, emails, phone numbers) here. */
type Props = Record<string, string | number | boolean>;

export function track(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer?.push({ event, ...props });
}
