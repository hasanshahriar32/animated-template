/** pledge: five dark-sky rules as large lines that burn ember and switch off as they pass the middle of the screen (animation: scene:pledge) */
export default function Pledge() {
  return (
    <section id="pledge" data-8b-section="pledge" aria-labelledby="pledge-title">
      <div className="pledge__inner">
        <div className="pledge__head">
          <h2 className="m-text-3" id="pledge-title" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">We Keep<br /> It Dark</h2>
          <p className="m-text-6">A dark sky is the one thing we could never build back. These rules hold on every ridge, and they are written into our leases with the land.</p>
        </div>
        <ol className="pledge__rules" data-8b-items=":scope > li">
          <li className="pledge__rule">
            <p className="m-text-4 pledge__line">No light above knee height, anywhere on the ridge.</p>
            <p className="m-text pledge__note">Path lamps point at the ground and stop at your ankles.</p>
          </li>
          <li className="pledge__rule">
            <p className="m-text-4 pledge__line">Amber bulbs only, and few of them.</p>
            <p className="m-text pledge__note">Warm, dim glass that leaves your night vision alone.</p>
          </li>
          <li className="pledge__rule">
            <p className="m-text-4 pledge__line">Shared lamps go off at ten, every night.</p>
            <p className="m-text pledge__note">Your own lamps stay yours, on a timer you can override.</p>
          </li>
          <li className="pledge__rule">
            <p className="m-text-4 pledge__line">No generators, no drones, no speakers.</p>
            <p className="m-text pledge__note">The loudest thing on the ridge should be the wind.</p>
          </li>
          <li className="pledge__rule">
            <p className="m-text-4 pledge__line">Nothing built that shows from the next ridge.</p>
            <p className="m-text pledge__note">Every stay turns its glass away from the others.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
