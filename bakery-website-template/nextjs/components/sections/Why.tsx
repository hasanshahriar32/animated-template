import type { CSSProperties } from 'react';

/** why-okapi: six reasons as stickers around a round turning mark with the curved text "Why Okapi? · Why Okapi? · ..." (animation: scene:stickers) */
export default function Why() {
  return (
    <section id="why" data-8b-section="why-okapi">
      <div className="m-surface wy">
        <svg className="wy__blobs" viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-40 520C80 430 210 470 300 560 390 650 330 760 460 820L-40 820ZM1480 -20C1360 40 1300 140 1340 250 1380 360 1300 430 1180 400 1060 370 980 250 1020 140 1060 30 1000 -20 960 -20Z" />
        </svg>
        {" "}
        <h2 className="sr-only">Why Okapi?</h2>
        <div className="wy__stage">
          <div className="wy__mark" aria-hidden="true">
            <svg className="wy__ring" viewBox="0 0 300 300">
              <defs>
                <path id="wy-path" d="M150 150m-112 0a112 112 0 1 1 224 0a112 112 0 1 1-224 0" />
              </defs>
              <circle cx="150" cy="150" r="70" />
              <text>
                <textPath href="#wy-path" textLength="700" lengthAdjust="spacing">Why Okapi? · Why Okapi? · Why Okapi? ·</textPath>
              </text>
            </svg>
            {" "}
            <svg className="wy__logo" viewBox="0 0 40 40">
              <path d="M11 28 18.5 11M17.5 31 25 14M24 31 29 20" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
            </svg>
          </div>
          <ul className="wy__stickers" data-8b-items=":scope > li">
            <li className="m-text-6 wy__sticker" style={{ '--why-li-m-text-6-rotate-from': "28deg", '--why-li-m-text-6-rotate-to': "-5deg" } as CSSProperties}>Real butter, always</li>
            <li className="m-text-6 wy__sticker" style={{ '--why-li-m-text-6-rotate-from': "-28deg", '--why-li-m-text-6-rotate-to': "4deg" } as CSSProperties}>Flour from one farm</li>
            <li className="m-text-6 wy__sticker" style={{ '--why-li-m-text-6-rotate-from': "28deg", '--why-li-m-text-6-rotate-to': "3deg" } as CSSProperties}>Never sold day-old</li>
            <li className="m-text-6 wy__sticker" style={{ '--why-li-m-text-6-rotate-from': "-28deg", '--why-li-m-text-6-rotate-to': "-4deg" } as CSSProperties}>Free delivery, 3 miles</li>
            <li className="m-text-6 wy__sticker" style={{ '--why-li-m-text-6-rotate-from': "28deg", '--why-li-m-text-6-rotate-to': "-2.5deg" } as CSSProperties}>Vegan bakes daily</li>
            <li className="m-text-6 wy__sticker" style={{ '--why-li-m-text-6-rotate-from': "-28deg", '--why-li-m-text-6-rotate-to': "5deg" } as CSSProperties}>Coffee from next door</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
