import IdleSection from '@/components/ui/IdleSection';

/** tempo: dark band with three lanes, each with an orange runner looping at its own pace */
export default function Tempo() {
  return (
    <IdleSection id="tempo" data-8b-section="tempo" aria-labelledby="tempo-title">
      <div className="wrap">
        <div className="tp-head">
          <h2 id="tempo-title" className="m-text-3" data-8b-motion="brake">Every brand gets a tempo</h2>
          <p className="m-text-7">Before we animate anything, we choose how your brand moves: how fast it arrives, how hard it stops, how long it holds. Three of the tempos we have written so far:</p>
        </div>
        <ul className="tp-lanes" data-8b-items=":scope > .tp-lane">
          <li className="tp-lane tp-lane--glide">
            <div className="tp-label">
              <h3 className="m-text-5">Glide</h3>
              <p className="m-text-7">A long ease-out. Nothing arrives in a hurry; for brands that should feel inevitable.</p>
            </div>
            <div className="tp-track" aria-hidden="true">
              <span className="tp-run">
                <span className="tp-runner" />
              </span>
            </div>
          </li>
          <li className="tp-lane tp-lane--snap">
            <div className="tp-label">
              <h3 className="m-text-5">Snap</h3>
              <p className="m-text-7">Fast in, hard stop, a beat of stillness. For brands that make decisions.</p>
            </div>
            <div className="tp-track" aria-hidden="true">
              <span className="tp-run">
                <span className="tp-runner" />
              </span>
            </div>
          </li>
          <li className="tp-lane tp-lane--pulse">
            <div className="tp-label">
              <h3 className="m-text-5">Pulse</h3>
              <p className="m-text-7">An even swing with a heartbeat on top. For brands that live with their audience every day.</p>
            </div>
            <div className="tp-track" aria-hidden="true">
              <span className="tp-run">
                <span className="tp-runner" />
              </span>
            </div>
          </li>
        </ul>
      </div>
    </IdleSection>
  );
}
