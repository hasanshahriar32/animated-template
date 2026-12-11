/** lettering: an inscription held on screen, of three lines cut line by line, then a heading, a paragraph, three prices and a button (demo: house names from £380, memorials from £1,450, inscriptions by the letter) (animation: scene:lettering) */
export default function Lettering() {
  return (
    <section id="lettering" data-8b-section="lettering" aria-labelledby="lettering-title">
      <div className="lt-runway">
        <div className="lt-stage">
          <p className="lt-inscription m-text-6">
            <span className="lt-line">Cut once</span>
            {" "}
            <span className="lt-line">set for good</span>
            {" "}
            <span className="lt-line">signed by hand</span>
          </p>
        </div>
      </div>
      <div className="lt-body l-wrap">
        <div>
          <h2 className="m-text-2" id="lettering-title" data-8b-motion="lines" data-8b-split="lines">Letters cut by hand</h2>
        </div>
        <div>
          <p className="m-text-5">Every letter is drawn on the stone first, then cut in V-section with a mallet and a chisel. Slate takes the finest serifs; Portland and Bath stone take the weather.</p>
          <dl className="lt-prices m-text" data-8b-items=":scope > div">
            <div>
              <dt>House names and plaques</dt>
              <dd className="lt-price">from £380</dd>
              <dd>Slate or stone, drawn to your house, fixed by us</dd>
            </div>
            <div>
              <dt>Memorials and headstones</dt>
              <dd className="lt-price">from £1,450</dd>
              <dd>Your wording drawn full size before a letter is cut</dd>
            </div>
            <div>
              <dt>Inscriptions in place</dt>
              <dd className="lt-price">by the letter</dd>
              <dd>Foundation stones and dates cut where they stand</dd>
            </div>
          </dl>
          <div className="lt-actions">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Commission an inscription</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
