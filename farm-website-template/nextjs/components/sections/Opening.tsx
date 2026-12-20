import type { CSSProperties } from 'react';

/** opening: two screens: the farm name in huge type with a lead and booking button, then a field photo that splits into rows and gives way to a dark screen with a statement and three facts (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="opening__first">
        <h1 className="opening__mark" style={{ '--len': "10" } as CSSProperties}>
          <span className="opening__mark-in">Pippin Row</span>
        </h1>
        <div className="opening__strip">
          <p className="opening__lead m-text-5">Pick-your-own strawberries, raspberries, cherries, plums, apples and pumpkins on twelve acres outside Lynsted, Kent.</p>
          <div className="opening__actions">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a picking slot</span>
            </a>
            {" "}
            <a className="m-link" href="#ripe">What's ripe this week</a>
          </div>
        </div>
      </div>
      <div className="opening__track">
        <div className="opening__stage">
          <figure className="opening__photo">
            <div className="opening__zoom">
              <div className="opening__drift">
                <img className="opening__img" data-8b-copies="6" src="https://images.unsplash.com/photo-1585254589738-aff16702b974?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3RyYXdiZXJyeSUyMGZpZWxkJTIwcm93c3xlbnwxfDB8fHwxNzkxNTU2NDIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A child lifts a bucket of strawberries in front of their face between long rows of plants" width="1600" height="1067" fetchPriority="high" />
              </div>
            </div>
          </figure>
          <div className="opening__second">
            <h2 className="opening__lines"><span className="opening__line">Twelve acres,</span> <span className="opening__line">six crops,</span> <span className="opening__line">one rule:</span> <span className="opening__line">pick it when it's ready.</span></h2>
            <div className="opening__foot">
              <p className="opening__fact m-text">Free to walk in. You pay only for what you carry back to the scales.</p>
              <p className="opening__fact m-text">Strawberries are in rows three to seven this week; raspberries from Saturday.</p>
              <p className="opening__fact m-text">Late picking every Friday in June and July, until nine.</p>
              {" "}
              <a className="m-btn-2" href="#ripe">
                <span className="m-btn-2__label">See every crop</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
