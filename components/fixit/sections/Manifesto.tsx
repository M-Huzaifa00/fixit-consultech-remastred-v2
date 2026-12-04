import { MANIFESTO } from "../data";

const WORDS = MANIFESTO.split(" ");

/* Words light up one by one as the paragraph scrolls through the viewport. The words are split
   here once; the motion engine toggles .is-on on them, so scrolling never re-renders React.
   Every word starts lit, so the text is fully readable without JS or with reduced motion. */
export function Manifesto() {
  return (
    <section className="fx-mf-s" aria-label="Our point of view">
      <div className="fx-wrap fx-mf-g">
        <div className="fx-mf-side">
          <a className="fx-more" href="#how">See a month of work</a>
        </div>
        <p className="fx-mf" data-lit-words>
          {WORDS.map((t, i) => (
            <span key={i} className="fx-mw is-on">
              {t + " "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
