import type { CSSProperties } from 'react';

/** tastings: a heading, a photo of a laid table and four dated tasting rows with seats, price and a Book a seat link */
export default function Tastings() {
  return (
    <section id="tastings" data-8b-section="tastings" aria-labelledby="tastings-title">
      <div className="tastings__head">
        <h2 className="m-text-3" id="tastings-title" data-8b-motion="rise" data-8b-split="lines">Thursdays in the cellar</h2>
        <p className="m-text-5">Once a month we set a long table between the shelves and taste our way through one idea. Bread, pickles and a matched glass are included.</p>
      </div>
      <figure className="tastings__photo" data-8b-motion="step">
        <img src="https://images.unsplash.com/photo-1707037489765-1a12e1f90164?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2hlZXNlJTIwdGFzdGluZyUyMGV2ZW5pbmclMjB3aW5lfGVufDF8MHx8fDE3OTE0MTE4NjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1170&amp;q=60" alt="A candle-lit table laid with cheeses and wine" width="5867" height="3934" loading="lazy" />
      </figure>
      <ul className="tastings__list" data-8b-items=":scope > .tastings__row">
        <li className="tastings__row">
          <span className="tastings__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
          {" "}
          <time className="tastings__date" dateTime="2026-11-05">5 Nov</time>
          {" "}
          <div className="tastings__what">
            <h3 className="m-text-7">Alpine wheels, young to old</h3>
            <p className="m-text">Four Comtés, from eight to thirty months.</p>
          </div>
          {" "}
          <span className="m-text-4 tastings__seats">14 seats</span>
          {" "}
          <span className="m-text tastings__price">£38</span>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@affina.example?subject=Alpine%20wheels%2C%205%20November">
            <span className="m-link__label">Book a seat</span>
            <span className="m-link__icon" aria-hidden="true">↗</span>
          </a>
        </li>
        <li className="tastings__row">
          <span className="tastings__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.08s" } as CSSProperties} />
          {" "}
          <time className="tastings__date" dateTime="2026-12-03">3 Dec</time>
          {" "}
          <div className="tastings__what">
            <h3 className="m-text-7">Blue, three ways</h3>
            <p className="m-text">A cow’s blue, a sheep’s blue and a soft goat’s blue.</p>
          </div>
          {" "}
          <span className="m-text-4 tastings__seats">14 seats</span>
          {" "}
          <span className="m-text tastings__price">£36</span>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@affina.example?subject=Blue%2C%20three%20ways%2C%203%20December">
            <span className="m-link__label">Book a seat</span>
            <span className="m-link__icon" aria-hidden="true">↗</span>
          </a>
        </li>
        <li className="tastings__row">
          <span className="tastings__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.16s" } as CSSProperties} />
          {" "}
          <time className="tastings__date" dateTime="2027-01-07">7 Jan</time>
          {" "}
          <div className="tastings__what">
            <h3 className="m-text-7">Cloth and wax</h3>
            <p className="m-text">Why a cloth-bound Cheddar tastes the way it does.</p>
          </div>
          {" "}
          <span className="m-text-4 tastings__seats">14 seats</span>
          {" "}
          <span className="m-text tastings__price">£36</span>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@affina.example?subject=Cloth%20and%20wax%2C%207%20January">
            <span className="m-link__label">Book a seat</span>
            <span className="m-link__icon" aria-hidden="true">↗</span>
          </a>
        </li>
        <li className="tastings__row">
          <span className="tastings__rule" aria-hidden="true" data-8b-motion="rule" style={{ '--rule-delay': "0.24s" } as CSSProperties} />
          {" "}
          <time className="tastings__date" dateTime="2027-02-04">4 Feb</time>
          {" "}
          <div className="tastings__what">
            <h3 className="m-text-7">Goats in winter</h3>
            <p className="m-text">Late-season goat’s milk and what the cellar does with it.</p>
          </div>
          {" "}
          <span className="m-text-4 tastings__seats">14 seats</span>
          {" "}
          <span className="m-text tastings__price">£34</span>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@affina.example?subject=Goats%20in%20winter%2C%204%20February">
            <span className="m-link__label">Book a seat</span>
            <span className="m-link__icon" aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
