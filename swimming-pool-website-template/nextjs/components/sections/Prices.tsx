import type { CSSProperties } from 'react';

/** prices: "Pay as you swim, or swim all summer": four ticket tiles with price stickers and a Book a swim button */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="pr-wrap u-wrap">
        <div className="pr-head">
          <h2 className="m-text-3" id="prices-title" data-8b-motion="rise" data-8b-enter="90%">Pay as you swim, or swim all summer</h2>
          <p className="m-text-7" data-8b-motion="rise" data-8b-enter="90%">Book a session online or pay at the gate: a third of every session is kept for walk-ups. Under-threes always swim free.</p>
        </div>
        <ul className="pr-tickets" data-8b-items=":scope > .pr-ticket">
          <li className="pr-ticket m-surface-3">
            <h3 className="m-text-4">Single swim</h3>
            {" "}
            <span className="m-badge" data-8b-motion="stick" style={{ '--stick-rotate-to': "-9deg" } as CSSProperties}>£4.50</span>
            {" "}
            <dl className="pr-rows m-text">
              <div>
                <dt>Adult</dt>
                <dd className="m-text-8">£4.50</dd>
              </div>
              <div>
                <dt>Child, 3 to 15</dt>
                <dd className="m-text-8">£2.50</dd>
              </div>
              <div>
                <dt>Concession</dt>
                <dd className="m-text-8">£3.20</dd>
              </div>
              <div>
                <dt>Family, 2 + 2</dt>
                <dd className="m-text-8">£12</dd>
              </div>
            </dl>
          </li>
          <li className="pr-ticket m-surface-2">
            <h3 className="m-text-4">Ten swims</h3>
            {" "}
            <span className="m-badge" data-8b-motion="stick" style={{ '--stick-rotate-to': "-9deg" } as CSSProperties}>£40</span>
            {" "}
            <p className="m-text">A card for ten adult swims. Share it with friends; it lasts a year from the first stamp.</p>
          </li>
          <li className="pr-ticket m-surface-4">
            <h3 className="m-text-4">Summer pass</h3>
            {" "}
            <span className="m-badge" data-8b-motion="stick" style={{ '--stick-rotate-to': "-9deg" } as CSSProperties}>£150</span>
            {" "}
            <dl className="pr-rows m-text">
              <div>
                <dt>Adult, May to September</dt>
                <dd className="m-text-8">£150</dd>
              </div>
              <div>
                <dt>Child</dt>
                <dd className="m-text-8">£70</dd>
              </div>
            </dl>
            <p className="m-text-5">Every session, plus two guest swims.</p>
          </li>
          <li className="pr-ticket m-surface-5">
            <h3 className="m-text-4">Cold club</h3>
            {" "}
            <span className="m-badge-2" data-8b-motion="stick" style={{ '--stick-rotate-to': "8deg" } as CSSProperties}>£60</span>
            {" "}
            <p className="m-text">October to April with the sauna included, and a hot drink on Sunday mornings.</p>
          </li>
        </ul>
        <div className="pr-foot">
          <p className="m-text-5">Prices for the 2026 season. Concessions cover students, over-65s and anyone on benefits; no proof needed at the gate.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a swim</span>
          </a>
        </div>
      </div>
    </section>
  );
}
