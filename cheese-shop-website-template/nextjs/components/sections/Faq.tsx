import type { CSSProperties } from 'react';

/** faq: six questions in native details elements with hairlines, beside a heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq__grid">
        <div className="faq__head">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="rise" data-8b-split="lines">Questions at the counter</h2>
          <p className="m-text-5">Anything else, ask us in the shop or by email.</p>
        </div>
        <ul className="faq__list" data-8b-items=":scope > .faq__item">
          <li className="faq__item">
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
            <details>
              <summary className="m-text-7">Do you post cheese?<span className="faq__sign" aria-hidden="true" /></summary>
              <p className="m-text">Yes: Tuesday to Thursday, by next-day courier in insulated boxes, anywhere in mainland UK. We don’t post on Fridays, so nothing sits in a depot over the weekend.</p>
            </details>
          </li>
          <li className="faq__item">
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.08s" } as CSSProperties} />
            <details>
              <summary className="m-text-7">How long will it keep?<span className="faq__sign" aria-hidden="true" /></summary>
              <p className="m-text">Hard cheeses keep two to three weeks in their paper in the salad drawer; soft and fresh cheeses about a week. Re-wrap in fresh paper if the old one turns greasy.</p>
            </details>
          </li>
          <li className="faq__item">
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.16s" } as CSSProperties} />
            <details>
              <summary className="m-text-7">Can you cut a whole wheel for a wedding?<span className="faq__sign" aria-hidden="true" /></summary>
              <p className="m-text">Gladly: stacked wheels, whole cheeses and long boards for any number of guests. Give us two weeks’ notice for the big wheels.</p>
            </details>
          </li>
          <li className="faq__item">
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.24s" } as CSSProperties} />
            <details>
              <summary className="m-text-7">Is it all raw-milk cheese?<span className="faq__sign" aria-hidden="true" /></summary>
              <p className="m-text">Most of it, and every label says which. If you’re pregnant or avoiding raw milk, ask and we’ll point you to the pasteurised ones.</p>
            </details>
          </li>
          <li className="faq__item">
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.32s" } as CSSProperties} />
            <details>
              <summary className="m-text-7">Do you have vegetarian cheeses?<span className="faq__sign" aria-hidden="true" /></summary>
              <p className="m-text">About half the counter uses vegetarian rennet, and the label strip says so.</p>
            </details>
          </li>
          <li className="faq__item">
            <span className="faq__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.4s" } as CSSProperties} />
            <details>
              <summary className="m-text-7">Can I bring my own containers?<span className="faq__sign" aria-hidden="true" /></summary>
              <p className="m-text">Yes. We weigh your box first and cut straight into it.</p>
            </details>
          </li>
        </ul>
      </div>
    </section>
  );
}
