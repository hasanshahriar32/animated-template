/** opening: two screens: the title with a moving orange splash, a rail of facts and a pickup button, then an orange screen with the morning promise and a photo in a drop (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="o-s1">
        <div className="o-fill" aria-hidden="true" />
        {" "}
        <span className="o-drop o-drop--a" aria-hidden="true">
          <span className="m-drop" />
        </span>
        {" "}
        <span className="o-drop o-drop--b" aria-hidden="true">
          <span className="m-drop o-bob" />
        </span>
        {" "}
        <span className="o-drop o-drop--c" aria-hidden="true">
          <span className="m-drop-2 o-bob" />
        </span>
        {" "}
        <span className="o-drop o-drop--d" aria-hidden="true">
          <span className="m-drop" />
        </span>
        {" "}
        <div className="o-head">
          <h1 className="o-title m-text-2"><span className="o-line">Blood orange,</span> <span className="o-line">carrot,</span> <span className="o-line">ginger &amp; lime</span> <span className="o-line">cold</span> <span className="o-line">pressed</span></h1>
        </div>
        <div className="o-act">
          <p className="m-text">A cold-pressed juice bar on Leith Walk. Nine juices pressed every morning at seven and sold the same day.</p>
          <div className="o-act__row">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Order for pickup</span>
            </a>
            {" "}
            <a className="m-link" href="#board">See today's board</a>
          </div>
        </div>
        <aside className="o-rail" aria-label="This week's press">
          <span className="o-rail__rule" aria-hidden="true" />
          {" "}
          <p className="m-text-5">No.&nbsp;02</p>
          <dl className="m-spec">
            <div className="m-spec__row">
              <dt className="m-text-3">Pressed</dt>
              <dd className="m-text-4">07:00 daily</dd>
            </div>
            <div className="m-spec__row">
              <dt className="m-text-3">Size</dt>
              <dd className="m-text-4">350 ml</dd>
            </div>
            <div className="m-spec__row">
              <dt className="m-text-3">Base</dt>
              <dd className="m-text-4">Blood orange</dd>
            </div>
            <div className="m-spec__row">
              <dt className="m-text-3">Price</dt>
              <dd className="m-text-4">£5.60</dd>
            </div>
          </dl>
          {" "}
          <span className="o-rail__rule o-rail__rule--end" aria-hidden="true" />
          {" "}
          <a className="m-btn-2" href="#press-note" aria-label="Read why it is pressed every morning">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 10l5 5 5-5" />
            </svg>
          </a>
        </aside>
      </div>
      <div className="o-s2" id="press-note">
        <h2 className="o-s2__title m-text-2"><span>Nothing on</span> <span>our counter</span> <span>is older than</span> <span>this morning</span></h2>
        <div className="o-s2__text">
          <p className="m-text">We start the press at seven, bottle nine juices by half past nine and sell them the same day. At four o'clock whatever is left goes to the community fridge on Pilrig Street, so every morning starts with empty shelves.</p>
          <dl className="m-spec o-s2__facts">
            <div className="m-spec__row">
              <dt className="m-text-3">First press</dt>
              <dd className="m-text-4">07:00</dd>
            </div>
            <div className="m-spec__row">
              <dt className="m-text-3">On the board</dt>
              <dd className="m-text-4">Nine juices</dd>
            </div>
            <div className="m-spec__row">
              <dt className="m-text-3">Left at four</dt>
              <dd className="m-text-4">To the community fridge</dd>
            </div>
          </dl>
          <p>
            <a className="m-link-2" href="#board">Today's board</a>
          </p>
        </div>
        <figure className="o-s2__photo">
          <img src="https://images.unsplash.com/photo-1740783525811-4d430caed80f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Ymxvb2QlMjBvcmFuZ2UlMjBzbGljZWR8ZW58MXwwfHx8MTc5MTU2Nzc5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" width="1600" height="1205" alt="Blood oranges cut into wedges in a white bowl" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
