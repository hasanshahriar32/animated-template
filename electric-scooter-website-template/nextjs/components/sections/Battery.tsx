import BatterySection from '@/components/ui/BatterySection';

/** battery: charging explainer: photo with a notch and a "3 hours" note, heading, paragraph and three steps (Lift, Plug, Ride) */
export default function Battery() {
  return (
    <BatterySection id="battery" className="wrap sec" data-8b-section="battery" aria-labelledby="bt-title">
      <div className="bt-media" data-8b-motion="notch" data-8b-enter="80%">
        <div className="bt-panel">
          <img src="https://images.unsplash.com/photo-1672149165647-1a53f84cbefb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2hhcmdpbmclMjBjYWJsZSUyMHBsdWd8ZW58MXwwfHx8MTc5MTQ0NjE0NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" alt="A hand pushing a charging plug into its socket" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="bt-note">
          <p className="m-text-7">3 hours</p>
          <p className="m-text-6">From flat to full on an ordinary plug. Thirty minutes covers the school run.</p>
        </div>
      </div>
      <div className="bt-copy">
        <h2 className="m-text-3" id="bt-title" data-8b-motion="lines" data-8b-split="lines">Charge it at your desk, not at a pump.</h2>
        <p className="m-text">The battery sits under the seat with a handle on top. Lift it out, carry it up to the flat or the office and plug it into the wall like a laptop.</p>
        <ol className="bt-steps" data-8b-items=":scope > li">
          <li>
            <span className="m-text-4">1</span>
            <h3 className="m-text-5">Lift</h3>
            <p className="m-text-6">Unlock the seat with the key fob and pull the battery out by its handle.</p>
          </li>
          <li>
            <span className="m-text-4">2</span>
            <h3 className="m-text-5">Plug</h3>
            <p className="m-text-6">Any three-pin socket. The charger lives in the battery, not in a box.</p>
          </li>
          <li>
            <span className="m-text-4">3</span>
            <h3 className="m-text-5">Ride</h3>
            <p className="m-text-6">Drop it back in, hear nothing, go. A ring of light on the dial shows the charge.</p>
          </li>
        </ol>
      </div>
    </BatterySection>
  );
}
