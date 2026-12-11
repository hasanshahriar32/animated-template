import type { CSSProperties } from 'react';

// The line count and the bank's line position: keep equal to the data element, data-bank and --market-count below.
const COUNT = 94;
const BANK = 31;

/** market: a chart of 94 thin lines, your bank as one dark line, which light up and grow outward as you scroll, above three lender kinds (animation: scene:market) */
export default function Market() {
  return (
    <section id="market" className="market" data-8b-section="market" aria-labelledby="market-title">
      <div className="container">
        <div className="market__head">
          <h2 id="market-title" className="m-text-3">Your bank shows you one shelf. We show you the whole market.</h2>
          <p className="m-text market__lead">A bank can only offer its own mortgages. We compare <data className="market__count" value="94">94 lenders</data>, including building societies and specialist lenders that only take applications through brokers, and rank them by what you would actually pay.</p>
        </div>
        <div className="market__chart" style={{ '--market-count': "94", '--market-bank': "31" } as CSSProperties}>
          <div className="market__field has-lines" data-bank="31" aria-hidden="true">
            <div className="market__lines">
              {Array.from({ length: COUNT }, (_, index) => (
                <i key={index} className={index === BANK ? 'market__line is-bank' : 'market__line'} />
              ))}
            </div>
          </div>
          <div className="market__labels">
            <p className="market__label market__label--bank">
              <span className="m-text-5">Your bank</span>
              <span className="m-text-6">One lender's deals</span>
            </p>
            <p className="market__label market__label--end">
              <span className="m-text-5">Keylight</span>
              <span className="m-text-6">Every lender, ranked by total cost</span>
            </p>
          </div>
        </div>
        <ul className="market__kinds" role="list" data-8b-items=":scope > li">
          <li>
            <h3 className="m-text-4">High-street banks</h3>
            <p className="m-text-6">The names you know, compared on fees and cashback as well as the headline rate.</p>
          </li>
          <li>
            <h3 className="m-text-4">Building societies</h3>
            <p className="m-text-6">Often kinder to overtime, bonuses, smaller deposits and first homes.</p>
          </li>
          <li>
            <h3 className="m-text-4">Specialist lenders</h3>
            <p className="m-text-6">For the self-employed, new contractors and anyone with a blip on their credit file.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
