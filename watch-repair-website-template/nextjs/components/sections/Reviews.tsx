/** reviews: six customer quotes in a zig-zag list, read one at a time (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="l-cut" data-8b-section="reviews">
      <div className="l-wrap l-grid">
        <div className="reviews__head">
          <h2 className="reviews__title m-text-3"><span>640 reviews.</span> <span className="m-tone">Six of them here.</span></h2>
          <p className="reviews__lead m-text">4.9 out of 5, mostly from people who brought back a watch they had given up on.</p>
        </div>
        <ol className="reviews__list" data-8b-items="">
          <li className="reviews__item">
            <blockquote className="m-text-4">
              <p>“My grandfather’s railway watch hadn’t ticked since 1979. It came back with his old mainspring in a little envelope.”</p>
            </blockquote>
            <p className="reviews__who m-text-6"><span>Duncan R.</span> <span className="m-tone">1911 pocket watch · now +4 s a day</span></p>
          </li>
          <li className="reviews__item">
            <blockquote className="m-text-4">
              <p>“They called before replacing anything, and the price never moved.”</p>
            </blockquote>
            <p className="reviews__who m-text-6"><span>Priya S.</span> <span className="m-tone">1972 chronograph</span></p>
          </li>
          <li className="reviews__item">
            <blockquote className="m-text-4">
              <p>“Two seconds a day fast. It has never been this good, even new.”</p>
            </blockquote>
            <p className="reviews__who m-text-6"><span>Tom W.</span> <span className="m-tone">1998 chronograph</span></p>
          </li>
          <li className="reviews__item">
            <blockquote className="m-text-4">
              <p>“I posted it from Bristol on Monday and had photos and a quote by Wednesday.”</p>
            </blockquote>
            <p className="reviews__who m-text-6"><span>Aoife M.</span> <span className="m-tone">1958 dress watch</span></p>
          </li>
          <li className="reviews__item">
            <blockquote className="m-text-4">
              <p>“They left the scratches I asked them to leave. That matters more than people think.”</p>
            </blockquote>
            <p className="reviews__who m-text-6"><span>Hugh L.</span> <span className="m-tone">1944 field chronometer</span></p>
          </li>
          <li className="reviews__item">
            <blockquote className="m-text-4">
              <p>“The water test took ten minutes and I watched every second of it.”</p>
            </blockquote>
            <p className="reviews__who m-text-6"><span>Sana K.</span> <span className="m-tone">2004 steel diver</span></p>
          </li>
        </ol>
      </div>
    </section>
  );
}
