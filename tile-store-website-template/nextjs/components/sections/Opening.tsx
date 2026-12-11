/** opening: one screen of ruled cells: department links, opening hours, a three-line h1, a paragraph and buttons, and a red tiled bathroom photo, between blocks of blue, yellow and red (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__s2">
        <div className="op__s2-edge" aria-hidden="true" />
        <div className="op__s2-blue" aria-hidden="true">
          <span className="fill" />
        </div>
        <ul className="op__s2-dept" data-8b-items=":scope > li">
          <li>
            <a className="m-link-2" href="#bonds">Wall tiles</a>
          </li>
          <li>
            <a className="m-link-2" href="#materials">Floor tiles</a>
          </li>
          <li>
            <a className="m-link-2" href="#rooms">Bathrooms</a>
          </li>
          <li>
            <a className="m-link-2" href="#service">Fitting</a>
          </li>
        </ul>
        <div className="op__s2-yellow" aria-hidden="true">
          <span className="fill" />
        </div>
        <p className="op__s2-note m-text-4">Showroom open Monday to Saturday, 9 to 5:30.</p>
        <div className="op__s2-red" aria-hidden="true">
          <span className="fill" />
        </div>
        <div className="op__s2-text">
          <h1 id="opening-title" className="op__s2-title m-text-3"><span className="line">Every wall</span> <span className="line">starts as</span> <span className="line">a grid.</span></h1>
          <div className="op__s2-copy">
            <p className="m-text">TEGEL is a tile shop and bathroom studio in Belfast. We stock 1,400 wall and floor tiles, draw the setting-out for every room we sell to, and send our own fitters to lay it.</p>
            <p className="op__s2-actions">
              <a className="m-btn-2" href="#samples">
                <span className="m-btn__label">Free sample</span>
              </a>
              <a className="m-link" href="#contact">Visit the showroom</a>
            </p>
          </div>
        </div>
        <figure className="op__s2-photo">
          <div className="op__s2-frame">
            <img fetchPriority="high" className="op__s2-img" src="https://images.unsplash.com/photo-1725181213236-6600c77c6e3d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cmVkJTIwc3F1YXJlJTIwdGlsZXN8ZW58MXwyfHx8MTc5MTU2Nzk3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" alt="A bathroom tiled floor to ceiling in red square tiles, with a long red basin and two taps" width="3003" height="3003" />
          </div>
          <figcaption className="op__s2-cap m-text-2">Signal 10×10, a bathroom in Holywood</figcaption>
        </figure>
        <div className="op__s2-corner" aria-hidden="true" />
      </div>
    </section>
  );
}
