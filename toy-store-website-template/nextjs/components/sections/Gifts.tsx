/** gifts: birthday lists in three steps on a candy card with two photos and a burst sticker (animation: scene:gifts) */
export default function Gifts() {
  return (
    <section id="gifts" data-8b-section="gifts" aria-labelledby="gifts-title">
      <div className="gf-card m-surface-2 u-wrap">
        <svg className="gf-burst" viewBox="0 0 200 200" aria-hidden="true">
          <polygon fill="currentColor" points="100.0,0.0 114.7,35.7 143.4,9.9 141.2,48.4 178.2,37.7 159.5,71.4 197.5,77.7 166.0,100.0 197.5,122.3 159.5,128.6 178.2,162.3 141.2,151.6 143.4,190.1 114.7,164.3 100.0,200.0 85.3,164.3 56.6,190.1 58.8,151.6 21.8,162.3 40.5,128.6 2.5,122.3 34.0,100.0 2.5,77.7 40.5,71.4 21.8,37.7 58.8,48.4 56.6,9.9 85.3,35.7" />
        </svg>
        {" "}
        <p className="gf-sticker m-text-5">Wrapped free in our own paper</p>
        <div className="gf-text">
          <h2 id="gifts-title" className="m-text-3">Birthday lists that actually work</h2>
          <p className="m-text-4">Your child picks from our shelves, we keep the list, and friends buy from it in the shop or by phone. No duplicates, no guessing.</p>
          <ol className="gf-steps" data-8b-items=":scope > li">
            <li>
              <span className="gf-num m-text-7">1</span>
              <p className="m-text"><strong>Pick.</strong> Come in, wander the shelves and point. We write it all down.</p>
            </li>
            <li>
              <span className="gf-num m-text-7">2</span>
              <p className="m-text"><strong>Share.</strong> Send friends the list's name. They buy in the shop or call us.</p>
            </li>
            <li>
              <span className="gf-num m-text-7">3</span>
              <p className="m-text"><strong>Wrapped.</strong> Every present is wrapped and tagged, ready for the party.</p>
            </li>
          </ol>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">
              <span className="m-btn-2__text">Start a list</span>
            </span>
          </a>
        </div>
        <div className="gf-photos">
          <figure className="gf-photo gf-photo--1">
            <img src="https://images.unsplash.com/photo-1595481197464-eddddfe2624c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d3JhcHBlZCUyMGdpZnRzJTIwY29sb3JmdWwlMjBwYXBlcnxlbnwxfDB8fHwxNzkxNDE0NTA1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="Rolls of brightly patterned wrapping paper standing side by side" width="4240" height="2384" loading="lazy" />
          </figure>
          <figure className="gf-photo gf-photo--2">
            <img src="https://images.unsplash.com/photo-1667864811044-b0bcd9ed4a46?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d3JhcHBlZCUyMGdpZnRzJTIwY29sb3JmdWwlMjBwYXBlcnxlbnwxfDB8fHwxNzkxNDE0NTA1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A pink gift bag stuffed with tissue paper next to a starry box" width="4649" height="3486" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
