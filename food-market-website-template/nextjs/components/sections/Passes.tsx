import type { CSSProperties } from 'react';

/** passes: three ticket cards: Walk in (free), Taster card (£20), Group bench (£15), each with a stub and a button */
export default function Passes() {
  return (
    <section id="passes" className="g-dark" data-8b-section="passes">
      <div className="ps-head l-wrap">
        <h2 className="m-text-2 ps-title">Tickets &amp; tokens</h2>
        <p className="m-text ps-lede">Entry is always free. Pay each stall by card, or load a taster card and wander.</p>
        <p className="m-sticker-2 ps-burst" data-8b-motion="slap" style={{ '--slap-rotate-from': "26deg", '--slap-rotate-to': "10deg", '--slap-delay': "0s" } as CSSProperties}>Tap to pay</p>
      </div>
      <ul className="ps-tickets l-wrap" data-8b-items="">
        <li className="ps-ticket m-surface" data-8b-motion="slap" style={{ '--slap-rotate-from': "16deg", '--slap-rotate-to': "0deg", '--slap-delay': "0.08s" } as CSSProperties}>
          <p className="ps-stub m-text-4">Admit one</p>
          <h3 className="m-text-3">Walk in</h3>
          <p className="ps-price">Free</p>
          <ul className="ps-incl">
            <li className="m-text">The whole lot, all weekend</li>
            <li className="m-text">Any seat at the long tables</li>
            <li className="m-text">Tap water, all night</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#visit">
            <span className="m-btn__label">Get directions</span>
          </a>
        </li>
        <li className="ps-ticket m-surface" data-8b-motion="slap" style={{ '--slap-rotate-from': "16deg", '--slap-rotate-to': "0deg", '--slap-delay': "0.16s" } as CSSProperties}>
          <p className="ps-stub m-text-4">Admit one</p>
          <h3 className="m-text-3">Taster card</h3>
          <p className="ps-price">£20</p>
          <ul className="ps-incl">
            <li className="m-text">Five tokens for any five stalls</li>
            <li className="m-text">One soft drink at the arches</li>
            <li className="m-text">Valid Friday to Sunday</li>
          </ul>
          {" "}
          <a data-8b-placeholder="email" className="m-btn-3" href="mailto:hello@moonbite.example?subject=Taster%20card">
            <span className="m-btn__label">Buy a card</span>
          </a>
        </li>
        <li className="ps-ticket m-surface" data-8b-motion="slap" style={{ '--slap-rotate-from': "16deg", '--slap-rotate-to': "0deg", '--slap-delay': "0.24s" } as CSSProperties}>
          <p className="ps-stub m-text-4">Admit eight</p>
          <h3 className="m-text-3">Group bench</h3>
          <p className="ps-price">£15</p>
          <ul className="ps-incl">
            <li className="m-text">Eight seats held for two hours</li>
            <li className="m-text">Deposit back as bar credit</li>
            <li className="m-text">Fridays and Sundays only</li>
          </ul>
          {" "}
          <a data-8b-placeholder="email" className="m-btn-2" href="mailto:hello@moonbite.example?subject=Group%20bench">
            <span className="m-btn__label">Hold a bench</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
