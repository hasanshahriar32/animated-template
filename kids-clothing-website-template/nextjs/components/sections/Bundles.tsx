import type { CSSProperties } from 'react';

/** starter-bundles: a giant word whose letters spread out while three bundle cards rise through it (animation: scene:bundle-curtain) */
export default function Bundles() {
  return (
    <section id="bundles" data-8b-section="starter-bundles" aria-labelledby="bundles-title">
      <div className="bun-panel" data-8b-box="bun-panel">
        <h2 id="bundles-title" className="m-text-2 bun-word" style={{ '--len': "7" } as CSSProperties} data-8b-split="chars">Bundles</h2>
        <ul className="bun-cards" data-8b-items="" data-8b-fixed="3">
          <li className="m-surface-2 bun-card">
            <div className="bun-card__top">
              <h3 className="m-text-6">First steps</h3>
              <span className="m-text-4 bun-card__age">Ages 1–2</span>
            </div>
            <p className="bun-card__price">
              <span className="bun-card__amount">£58</span>
              <span className="m-text-4">seven pieces</span>
            </p>
            <ul className="bun-card__list" data-8b-items="">
              <li className="m-text">Three organic cotton bodies</li>
              <li className="m-text">Two pairs of pull-on trousers</li>
              <li className="m-text">A knitted cardigan</li>
              <li className="m-text">A sun or snow hat</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Choose First steps</span>
              <span className="m-btn__chip" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
            </a>
          </li>
          <li className="m-surface-2 bun-card">
            <div className="bun-card__top">
              <h3 className="m-text-6">Nursery kit</h3>
              <span className="m-text-4 bun-card__age">Ages 2–4, most chosen</span>
            </div>
            <p className="bun-card__price">
              <span className="bun-card__amount">£96</span>
              <span className="m-text-4">ten pieces</span>
            </p>
            <ul className="bun-card__list" data-8b-items="">
              <li className="m-text">Two pairs of double-knee cords</li>
              <li className="m-text">Three long-sleeved tees</li>
              <li className="m-text">A splash suit</li>
              <li className="m-text">Two jumpers and two pairs of socks</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Choose Nursery kit</span>
              <span className="m-btn__chip" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
            </a>
          </li>
          <li className="m-surface-2 bun-card">
            <div className="bun-card__top">
              <h3 className="m-text-6">Big school</h3>
              <span className="m-text-4 bun-card__age">Ages 5–10</span>
            </div>
            <p className="bun-card__price">
              <span className="bun-card__amount">£128</span>
              <span className="m-text-4">twelve pieces</span>
            </p>
            <ul className="bun-card__list" data-8b-items="">
              <li className="m-text">Two pairs of playground-proof trousers</li>
              <li className="m-text">Four polo shirts</li>
              <li className="m-text">Two sweatshirts and a raincoat</li>
              <li className="m-text">Three pairs of socks</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Choose Big school</span>
              <span className="m-btn__chip" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
            </a>
          </li>
        </ul>
        <div className="bun-foot">
          <p className="m-text">Everything for a fresh start, folded into one box. Swap any size free within sixty days.</p>
          {" "}
          <a className="m-link" href="#faq">How swaps work</a>
        </div>
      </div>
    </section>
  );
}
