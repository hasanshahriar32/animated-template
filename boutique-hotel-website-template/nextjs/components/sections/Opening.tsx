import OpeningDrift from '@/components/ui/OpeningDrift';

/** opening: a headline cut as a window over a photo of the bay; scrolling opens the window to the full frame, then a statement and three facts arrive on the view (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="opening" data-8b-section="opening">
      <div className="opening__stage">
        <div className="opening__view">
          <div className="opening__zoom">
            <OpeningDrift>
              <img src="https://images.unsplash.com/photo-1782716583223-5c464eac06d3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d2luZG93JTIwc2h1dHRlcnMlMjBzZWElMjB2aWV3fGVufDF8MHx8fDE3OTEzODEyMDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="The bay at dusk through an open shutter: green hills, a yacht at anchor, still water" width="1600" height="1067" fetchPriority="high" />
            </OpeningDrift>
          </div>
          <div className="opening__scrim" />
        </div>
      </div>
      <div className="opening__first">
        <h1 className="m-text-2 opening__title">
          <span className="opening__upper">
            <span className="opening__line">A house where</span>
            <span className="opening__line">the sea keeps</span>
          </span>
          {" "}
          <span className="opening__lower">
            <span className="opening__line">the <em>hours</em>.</span>
          </span>
        </h1>
        <div className="opening__after">
          <p className="m-text opening__lede">Eleven rooms in a customs house of 1908, on the harbour wall of Marina di Serra.</p>
          <div className="opening__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a room</span>
            </a>
            {" "}
            <a className="m-link" href="#rooms">See the rooms</a>
          </div>
        </div>
      </div>
      <div className="opening__second">
        <p className="m-text-3 opening__statement">Shutters open at seven. The boats come in at half past nine. Nothing else in the house keeps a schedule.</p>
        <ul className="opening__facts m-text-4" data-8b-items=":scope > li">
          <li>Eleven rooms, six over the open sea</li>
          <li>Breakfast until noon under the vaults</li>
          <li>Four minutes on foot from the ferry</li>
        </ul>
      </div>
    </section>
  );
}
