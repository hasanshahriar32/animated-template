import type { CSSProperties } from 'react';

/** planning: three planning packages as rows with price, inclusions and timing */
export default function Planning() {
  return (
    <section id="planning" className="planning" data-8b-section="planning">
      <div className="planning__head l-grid">
        <h2 className="m-text-4" data-8b-motion="rise" data-8b-split="lines">Three ways to plan a garden wedding</h2>
        <p className="m-text">Every wedding gets one planner, a written run sheet and a rain plan. What changes is how early we start and how much you would rather not carry.</p>
      </div>
      <div className="planning__list" data-8b-items=":scope > .plan">
        <article className="plan l-grid">
          <span className="plan__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0s" } as CSSProperties} />
          {" "}
          <div className="plan__name">
            <h3 className="m-text-6">Full planning</h3>
            <p className="plan__price m-text-5">from £7,400</p>
          </div>
          <p className="plan__what m-text">From the first venue visit to the last carriage. For couples with demanding jobs, families abroad, or no wish to learn what a marquee weight is.</p>
          <ul className="plan__list m-text-2">
            <li>Venue search and visits</li>
            <li>Supplier shortlist and contracts</li>
            <li>A budget kept month by month</li>
            <li>Flowers with our growers</li>
            <li>Run sheet and rain plan</li>
            <li>Both planners on the day</li>
          </ul>
          <div className="plan__when">
            <p className="m-text-2">Usually twelve to eighteen months before the date.</p>
            {" "}
            <a className="m-link" href="#contact">
              <span className="m-link__label">Ask about full planning</span>
              <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>
        <article className="plan l-grid">
          <span className="plan__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0.06s" } as CSSProperties} />
          {" "}
          <div className="plan__name">
            <h3 className="m-text-6">Partial planning</h3>
            <p className="plan__price m-text-5">from £4,200</p>
          </div>
          <p className="plan__what m-text">You have found the garden and booked the photographer. We take it from there: the suppliers you still need, the design, the timings, the people.</p>
          <ul className="plan__list m-text-2">
            <li>Remaining suppliers booked</li>
            <li>Design and flowers in season</li>
            <li>Monthly calls, one planner</li>
            <li>Run sheet and rain plan</li>
            <li>Both planners on the day</li>
          </ul>
          <div className="plan__when">
            <p className="m-text-2">Usually six to nine months before the date.</p>
            {" "}
            <a className="m-link" href="#contact">
              <span className="m-link__label">Ask about partial planning</span>
              <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>
        <article className="plan l-grid">
          <span className="plan__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0.12s" } as CSSProperties} />
          {" "}
          <div className="plan__name">
            <h3 className="m-text-6">The day itself</h3>
            <p className="plan__price m-text-5">from £1,900</p>
          </div>
          <p className="plan__what m-text">You planned it all. Eight weeks out we take your notes, walk the venue, call every supplier and write the run sheet, then run the day so you can be a guest at it.</p>
          <ul className="plan__list m-text-2">
            <li>Venue walk and supplier calls</li>
            <li>Run sheet and rain plan</li>
            <li>Rehearsal the day before</li>
            <li>One planner, fourteen hours</li>
          </ul>
          <div className="plan__when">
            <p className="m-text-2">From eight weeks before the date.</p>
            {" "}
            <a className="m-link" href="#contact">
              <span className="m-link__label">Ask about the day</span>
              <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </article>
      </div>
      <div className="planning__end" aria-hidden="true">
        <span className="plan__rule" data-8b-motion="rule" style={{ '--rule-delay': "0.18s" } as CSSProperties} />
      </div>
    </section>
  );
}
