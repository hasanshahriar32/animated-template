import type { CSSProperties } from 'react';

/** bench: repair bench: heading, a priced list of five jobs, a workshop photo and a note on turnaround and collection */
export default function Bench() {
  return (
    <section id="bench" className="section" data-8b-section="bench" aria-labelledby="bench-title">
      <div className="wrap">
        <div className="bn-grid">
          <div className="bn-copy">
            <h2 className="m-text-3" id="bench-title">The bench</h2>
            <p className="m-text-6">Old decks and amplifiers come back to life at the back of the shop. Fixed prices for the common jobs, a written quote for everything else.</p>
            <ul className="bn-list" data-8b-items="">
              <li className="bn-row" data-8b-motion="slot" style={{ '--slot-delay': "0s" } as CSSProperties}>
                <h3 className="m-text">Belt replacement</h3>
                <p className="m-text-4">Any belt-drive deck, speed checked after</p>
                <p className="bn-price">£45</p>
              </li>
              <li className="bn-row" data-8b-motion="slot" style={{ '--slot-delay': "0.08s" } as CSSProperties}>
                <h3 className="m-text">Cartridge fitting</h3>
                <p className="m-text-4">Fitted, aligned, tracking force and bias set</p>
                <p className="bn-price">£35</p>
              </li>
              <li className="bn-row" data-8b-motion="slot" style={{ '--slot-delay': "0.16s" } as CSSProperties}>
                <h3 className="m-text">Full deck service</h3>
                <p className="m-text-4">Clean, lubricate, new belt, alignment and speed</p>
                <p className="bn-price">£120</p>
              </li>
              <li className="bn-row" data-8b-motion="slot" style={{ '--slot-delay': "0s" } as CSSProperties}>
                <h3 className="m-text">Amplifier service</h3>
                <p className="m-text-4">Controls cleaned, bias checked, tired parts replaced</p>
                <p className="bn-price">from £150</p>
              </li>
              <li className="bn-row" data-8b-motion="slot" style={{ '--slot-delay': "0.08s" } as CSSProperties}>
                <h3 className="m-text">Speaker repair</h3>
                <p className="m-text-4">Surrounds, crossovers and drive units</p>
                <p className="bn-price">from £90</p>
              </li>
            </ul>
          </div>
          <div className="bn-photo-wrap">
            <div data-8b-motion="rise">
              <div className="bn-photo m-panel">
                <img className="m-photo" src="https://images.unsplash.com/photo-1743836798811-6208a08233c9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZWxlY3Ryb25pY3MlMjB0ZWNobmljaWFuJTIwd29ya2JlbmNofGVufDF8MHx8fDE3OTE0NDYyNDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=940&amp;q=60" alt="A technician in safety glasses tests a circuit board with a multimeter" width="1600" height="1064" loading="lazy" />
              </div>
            </div>
            <div className="bn-note">
              <p className="m-text-5">Back in five working days</p>
              <p className="m-text-4">Drop it at the counter, or we collect within Leeds for £15.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
