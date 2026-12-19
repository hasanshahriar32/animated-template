import type { CSSProperties } from 'react';

/** opening: two screens: heading, intro and a featured event, then a giant wordmark that crosses over into a photo and a statement (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-hold">
        <div className="op-s1">
          <h1 className="op-title m-text-2" id="opening-title">We keep <span className="m-mark">books, quiet rooms</span> and <span className="m-mark">expert help</span> free for anyone who walks in.</h1>
          <div className="op-copy m-text">
            <p>Nine buildings, one card and a staff of librarians who would rather help than shush.</p>
            <p>Borrow a novel, a laptop or a sewing machine, book a room for the afternoon, or bring the question you have been carrying around for a year.</p>
          </div>
          <figure className="op-feature m-surface">
            <div className="op-feature__head m-text-4">
              <span>This week</span>
              <span>13–19 Oct</span>
            </div>
            <div className="op-feature__img">
              <img srcSet="https://images.unsplash.com/photo-1725582204324-64485236e2c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjByZWFkaW5nJTIwYm9vayUyMGxpYnJhcnklMjB3aW5kb3d8ZW58MXwxfHx8MTc5MTQ2MjY5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60 160w, https://images.unsplash.com/photo-1725582204324-64485236e2c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjByZWFkaW5nJTIwYm9vayUyMGxpYnJhcnklMjB3aW5kb3d8ZW58MXwxfHx8MTc5MTQ2MjY5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60 290w" sizes="(max-width: 767px) 53px, 23vw" src="https://images.unsplash.com/photo-1725582204324-64485236e2c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjByZWFkaW5nJTIwYm9vayUyMGxpYnJhcnklMjB3aW5kb3d8ZW58MXwxfHx8MTc5MTQ2MjY5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A woman reading a book by a tall window" width="3648" height="5472" fetchPriority="high" />
            </div>
            <figcaption>
              <span className="m-text-3">Quiet Mornings</span>
              <span className="m-text-4">Reading Hall · 9:00–11:00, no phones</span>
            </figcaption>
          </figure>
          <div className="op-info">
            <p className="m-text-4">1 Example Square, City Centre</p>
            <p className="m-text-4">Wi-fi and a desk on every floor</p>
            <p className="m-text-4">Free for everyone in the city</p>
            {" "}
            <a className="m-btn" href="#join">
              <span className="m-btn__label">Get a library card</span>
              <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="op-word" aria-hidden="true">
        <span className="op-word__move">
          <span className="op-word__track">
            <span className="m-text-6" style={{ '--len': "5" } as CSSProperties}>Alder</span>
          </span>
        </span>
        <span className="mark opening-mark-1" data-8b-motion="point" data-8b-enter="100% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
        <span className="mark opening-mark-2" data-8b-motion="point" data-8b-enter="0% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
      </div>
      <div className="op-s2">
        <figure className="op-s2__photo">
          <img src="https://images.unsplash.com/photo-1779366242320-cbaae99faca6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cGVvcGxlJTIwcmVhZGluZyUyMHB1YmxpYyUyMGxpYnJhcnl8ZW58MXwwfHx8MTc5MTQ2MjY2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" alt="The central reading hall: long tables, tall columns and people reading between the shelves" width="6000" height="4000" loading="lazy" />
        </figure>
        <div className="op-s2__text">
          <h2 className="m-text-2">We are not a warehouse for books. We are <span className="m-mark">the one room in the city</span> that <span className="m-mark">belongs to everyone</span>.</h2>
          <p className="m-text">Students revising, a retired engineer with the morning papers, toddlers at story time, a start-up on the third-floor desks. Nobody needs a ticket, a purchase or a reason to come in, and nobody is asked to leave before closing.</p>
          {" "}
          <a className="m-btn" href="#spaces">
            <span className="m-btn__label">Walk through the rooms</span>
            <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
