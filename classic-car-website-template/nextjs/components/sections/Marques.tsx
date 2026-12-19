import type { CSSProperties } from 'react';

/** marques: four rows of marque names with years on a red ground (demo: Jaguar, Alfa Romeo, Porsche, MG groups) (animation: scene:marques) */
export default function Marques() {
  return (
    <section id="marques" data-8b-section="marques" data-ground="red">
      <div className="mq__head">
        <h2 className="mq__title m-text-3" data-8b-motion="ink">Cars we know by heart</h2>
        <p className="mq__intro m-text-5" data-8b-motion="rise">We work on other cars too, but these are the marques whose drawings, suppliers and habits we know without looking them up.</p>
      </div>
      <ul className="mq__rows" data-8b-items="">
        <li className="mq__row" style={{ '--mq-shift': "-26" } as CSSProperties}>
          <span className="mq__names m-text-3"><span>Jaguar</span> / <span>Aston Martin</span> / <span>Austin-Healey</span></span>
          <span className="mq__years m-text-2">1948–1975</span>
        </li>
        <li className="mq__row" style={{ '--mq-shift': "19" } as CSSProperties}>
          <span className="mq__names m-text-3"><span>Alfa Romeo</span> / <span>Lancia</span> / <span>Fiat</span></span>
          <span className="mq__years m-text-2">1954–1979</span>
        </li>
        <li className="mq__row" style={{ '--mq-shift': "-13" } as CSSProperties}>
          <span className="mq__names m-text-3"><span>Porsche</span> / <span>Mercedes-Benz</span> / <span>BMW</span></span>
          <span className="mq__years m-text-2">1950–1977</span>
        </li>
        <li className="mq__row" style={{ '--mq-shift': "31" } as CSSProperties}>
          <span className="mq__names m-text-3"><span>MG</span> / <span>Triumph</span> / <span>Lotus</span> / <span>Jensen</span></span>
          <span className="mq__years m-text-2">1949–1979</span>
        </li>
      </ul>
    </section>
  );
}
