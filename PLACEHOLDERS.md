# Placeholders to resolve before launch

Everything below comes from the Claude Design canvas, which marks it as unconfirmed. It is shown on the site exactly as in the design: dashed "Confirm" chips stay visible and bracketed text is left in place. Nothing here was filled in or guessed.

## "Confirm" chips and FAQ answers (dashed badge on the page)

| Page | Where | Text shown | File |
|---|---|---|---|
| Home | Why FixIT → security card | Confirm: encryption, MFA & compliance details | `components/fixit/sections/Why.tsx` |
| Home | Team → "every timezone" card | Confirm before publishing | `components/fixit/sections/Team.tsx` |
| Home | Resources heading | Placeholder titles: swap in the 3 latest posts | `components/fixit/sections/Resources.tsx` (titles in `RES`, `components/fixit/data.ts`) |
| Bookkeeping & Reporting | FAQ "When will I get my reports each month?" | Confirm the close timeline, for example "by business day X". | `components/services/data.ts` |
| CFO & Advisory | FAQ "Do I need FixIT bookkeeping as well?" | Confirm whether CFO & Advisory is offered on its own or only with bookkeeping. | `components/services/data.ts` |
| CFO & Advisory | FAQ "How often do we meet?" | Confirm the meeting cadence, for example monthly plus board prep. | `components/services/data.ts` |
| Tax Preparation & Filing | FAQ "Which returns do you prepare?" | Confirm entity types and states covered. | `components/services/data.ts` |
| Tax Preparation & Filing | FAQ "Do you prepare individual returns for owners?" | Confirm whether owner or individual returns are included. | `components/services/data.ts` |
| Systems & Cloud Setup | FAQ "Will we lose our historical data?" | Confirm the migration approach and how much history moves across. | `components/services/data.ts` |
| Systems & Cloud Setup | FAQ "Do you train our team?" | Confirm whether training or handover sessions are included. | `components/services/data.ts` |

To resolve a FAQ placeholder, replace its `a` text and delete `tbd: true` from that entry in `components/services/data.ts`.

## Bracketed text

| Page | Where | Text | File |
|---|---|---|---|
| Tax Preparation & Filing | "What you receive" list | Filed federal and state returns **[confirm scope]** | `components/services/data.ts` (`SVC.tax.del`) |

## Links with no destination yet

The design gives these no real URL, so they point at `#top` or `#signin` for now.

| Link | Pages | File |
|---|---|---|
| Sign in | Home header + drawer, service headers | `Header.tsx`, `Overlays.tsx`, `ServicePage.tsx` |
| LinkedIn, Facebook, Instagram, X | Home footer | `components/fixit/sections/Footer.tsx` |
| Privacy policy, Terms of service, Cookie settings | Home footer | `components/fixit/sections/Footer.tsx` |

## Illustrative figures

Hero panels, the ledger, the dashboards and the "Monthly report / Board update / Tax summary / Go-live checklist" sheets are labelled "Illustrative UI" or "Illustrative example" in the design and on the site. They are sample numbers, not client data.

## Copy added in the build (not in the design)

- The form error line shown if `/api/consultation` fails: "We couldn’t send that just now. Please try again or call (321) 788-3937." (homepage and service modals). Please review the wording.
