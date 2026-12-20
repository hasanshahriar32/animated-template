import type { CSSProperties } from 'react';

/** hammer: three ink bars with the calls Going once, Going twice and Sold, each beside a way to bid, then a Hammer down stamp and a Register to bid button (animation: scene:hammer) */
export default function Hammer() {
  return (
    <section id="hammer" data-8b-section="hammer">
      <div className="hammer__stage page-wrap">
        <div className="hammer__head">
          <h2 className="hammer__title m-text-2">How to bid</h2>
          <p className="hammer__lead m-text-5">Three calls from the rostrum, three ways to be in the room when the hammer falls.</p>
        </div>
        <ol className="calls" data-8b-items="" data-8b-fixed="3">
          <li className="call">
            <div className="call__slot">
              <p className="call__bar m-surface-2">
                <span className="call__word m-text-2" style={{ '--len': "10" } as CSSProperties}>Going once</span>
              </p>
            </div>
            <div className="call__text">
              <h3 className="m-text-3">In the room</h3>
              <p className="m-text">Register at the front desk with photo ID, take a numbered paddle and raise it when the price is right. Our auctioneers see the smallest nod and are trained to ignore a scratched ear.</p>
            </div>
          </li>
          <li className="call">
            <div className="call__slot">
              <p className="call__bar m-surface-2">
                <span className="call__word m-text-2" style={{ '--len': "11" } as CSSProperties}>Going twice</span>
              </p>
            </div>
            <div className="call__text">
              <h3 className="m-text-3">By phone or commission</h3>
              <p className="m-text">Can't come? Leave us your top bid and we bid for you, never higher than we must. Or book a line and one of our staff will whisper the room to you, lot by lot.</p>
            </div>
          </li>
          <li className="call">
            <div className="call__slot">
              <p className="call__bar m-surface-2">
                <span className="call__word m-text-2" style={{ '--len': "5" } as CSSProperties}>Sold!</span>
              </p>
            </div>
            <div className="call__text">
              <h3 className="m-text-3">Live online</h3>
              <p className="m-text">Watch the room on the live stream and bid with one click from anywhere. The hammer falls at the same moment for everyone, wherever they sit.</p>
            </div>
          </li>
        </ol>
        <div className="hammer__foot">
          <p className="hammer__note m-text-4">Buyer's premium is 24% of the hammer price, VAT included. Pay and collect within five working days.</p>
          <div className="hammer__actions">
            <p className="hammer__stamp m-stamp">Hammer down</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Register to bid</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
