/** opening: tonight's show: date and doors line, the heading "The Late Show", a short intro, a four-act running order, a Book tonight button and a headliner photo (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__tonight" id="tonight">
        <div className="tn__copy">
          <p className="m-pill tn__pill">Thu 16 Oct · doors 19:30</p>
          <h1 className="m-text-2 tn__title">The Late<br />Show<span className="u-sr">, Snort comedy club, Leeds</span></h1>
          <p className="m-text-5 tn__lead">Four comics, one MC and a room that has had a drink. The best seat is the one nobody wants.</p>
          <ol className="tn__bill" data-8b-items=":scope > li">
            <li>
              <span className="m-text-3 tn__time">20:00</span>
              <span className="tn__name">Nell Hart</span>
              <span className="tn__role">MC. Learns every name in the front row.</span>
            </li>
            <li>
              <span className="m-text-3 tn__time">20:15</span>
              <span className="tn__name">Dev Rana</span>
              <span className="tn__role">Twenty minutes on his mum’s group chat.</span>
            </li>
            <li>
              <span className="m-text-3 tn__time">20:50</span>
              <span className="tn__name">Rosa Quint</span>
              <span className="tn__role">Deadpan, then somehow worse.</span>
            </li>
            <li>
              <span className="m-text-3 tn__time">21:30</span>
              <span className="tn__name">Ade Brooks</span>
              <span className="tn__role">Headliner. Forty minutes of a brand-new hour.</span>
            </li>
          </ol>
          <div className="tn__act">
            <a className="m-btn-2" href="#visit">
              <span className="m-btn__label">Book tonight · £14</span>
            </a>
            {" "}
            <p className="m-text-3">23 seats left</p>
          </div>
        </div>
        <figure className="m-frame tn__photo">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1608174390477-3caf11c4b44a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHBlcnNvbiUyMGxhdWdoaW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ1NTUzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Ade Brooks laughing on a stool against a dark wall" width="1600" height="2400" />
          {" "}
          <figcaption className="m-pill tn__cap">Headliner · Ade Brooks</figcaption>
        </figure>
      </div>
    </section>
  );
}
