import type { CSSProperties } from 'react';

/** opening: full-height photo first screen with headline, two buttons, three facts and a review card, then a white sheet with a statement, a note and a photo (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__hero">
        <div className="op__media">
          <div className="op__zoom">
            <div className="op__drift">
              <img fetchPriority="high" className="op__photo" src="https://images.unsplash.com/photo-1681641092941-b1acee507ee0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWFuJTIwbGF1Z2hpbmclMjBkaW5uZXIlMjB0YWJsZSUyMGZyaWVuZHN8ZW58MXwwfHx8MTc5MTQ2NzIyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" />
            </div>
          </div>
          <div className="op__veil" />
        </div>
        <div className="op__rings" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="op__copy">
          <div className="op__copy-in">
            <h1 className="m-text-2 op__title">Hear every voice at the table again.</h1>
            <p className="m-text-4 op__lead">Free hour-long hearing tests and independent hearing aids, looked after for years by the same audiologist in Stockbridge, Edinburgh.</p>
            <div className="op__actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a free test</span>
                <span className="m-btn__dot" aria-hidden="true" />
              </a>
              {" "}
              <a className="m-btn-2" href="#aids">
                <span className="m-btn__label">Hearing aids &amp; prices</span>
                <span className="m-btn__dot" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <ul className="op__facts m-text-5" data-8b-items="">
          <li>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M10 5.5V10l3 2" />
            </svg>
            <span>A full hour, free</span>
          </li>
          <li>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M3 9.5 10 4l7 5.5V16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
              <path d="M8 17v-4.5h4V17" />
            </svg>
            <span>60 days to try at home</span>
          </li>
          <li>
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <path d="M10 2.5 16 5v4.6c0 3.7-2.5 6.6-6 7.9-3.5-1.3-6-4.2-6-7.9V5z" />
              <path d="m7.2 10 2 2 3.6-3.8" />
            </svg>
            <span>Four years of aftercare</span>
          </li>
        </ul>
        <figure className="op__review m-surface">
          <p className="op__stars">
            <span aria-hidden="true">★★★★★</span>
            <span className="sr-only">Rated five out of five</span>
          </p>
          <blockquote className="m-text">“I had stopped going to the quiz night. Last Thursday our table won it.”</blockquote>
          <figcaption>
            <span className="op__initials" aria-hidden="true">MR</span>
            <span className="op__who">
              <b>Moira Ross</b>
              <span>Leith, fitted in March</span>
            </span>
          </figcaption>
        </figure>
      </div>
      <div className="op__next">
        <span className="nav-edge" data-8b-motion="mark" data-8b-enter="0% toggle" aria-hidden="true" />
        {" "}
        <p className="m-text-6 op__statement" style={{ '--n': "42" } as CSSProperties}><span className="op__q" style={{ '--i': "0" } as CSSProperties}>H</span>earing lo<span className="op__q" style={{ '--i': "1" } as CSSProperties}>s</span><span className="op__q" style={{ '--i': "2" } as CSSProperties}>s</span> <span className="op__q" style={{ '--i': "3" } as CSSProperties}>t</span>a<span className="op__q" style={{ '--i': "4" } as CSSProperties}>k</span>e<span className="op__q" style={{ '--i': "5" } as CSSProperties}>s</span> <span className="op__q" style={{ '--i': "6" } as CSSProperties}>t</span><span className="op__q" style={{ '--i': "7" } as CSSProperties}>h</span>e quie<span className="op__q" style={{ '--i': "8" } as CSSProperties}>t</span> <span className="op__q" style={{ '--i': "9" } as CSSProperties}>s</span>ound<span className="op__q" style={{ '--i': "10" } as CSSProperties}>s</span> <span className="op__q" style={{ '--i': "11" } as CSSProperties}>f</span>ir<span className="op__q" style={{ '--i': "12" } as CSSProperties}>s</span><span className="op__q" style={{ '--i': "13" } as CSSProperties}>t</span>: <span className="op__q" style={{ '--i': "14" } as CSSProperties}>t</span><span className="op__q" style={{ '--i': "15" } as CSSProperties}>h</span>e <span className="op__q" style={{ '--i': "16" } as CSSProperties}>s</span>, <span className="op__q" style={{ '--i': "17" } as CSSProperties}>t</span><span className="op__q" style={{ '--i': "18" } as CSSProperties}>h</span>e <span className="op__q" style={{ '--i': "19" } as CSSProperties}>f</span>, <span className="op__q" style={{ '--i': "20" } as CSSProperties}>t</span><span className="op__q" style={{ '--i': "21" } as CSSProperties}>h</span>e <span className="op__q" style={{ '--i': "22" } as CSSProperties}>t</span><span className="op__q" style={{ '--i': "23" } as CSSProperties}>h</span>. <span className="op__q" style={{ '--i': "24" } as CSSProperties}>T</span><span className="op__q" style={{ '--i': "25" } as CSSProperties}>h</span>en <span className="op__q" style={{ '--i': "26" } as CSSProperties}>t</span><span className="op__q" style={{ '--i': "27" } as CSSProperties}>h</span>e <span className="op__q" style={{ '--i': "28" } as CSSProperties}>p</span>un<span className="op__q" style={{ '--i': "29" } as CSSProperties}>c</span><span className="op__q" style={{ '--i': "30" } as CSSProperties}>h</span>line goe<span className="op__q" style={{ '--i': "31" } as CSSProperties}>s</span>, and w<span className="op__q" style={{ '--i': "32" } as CSSProperties}>h</span>ole <span className="op__q" style={{ '--i': "33" } as CSSProperties}>s</span>en<span className="op__q" style={{ '--i': "34" } as CSSProperties}>t</span>en<span className="op__q" style={{ '--i': "35" } as CSSProperties}>c</span>e<span className="op__q" style={{ '--i': "36" } as CSSProperties}>s</span> <span className="op__q" style={{ '--i': "37" } as CSSProperties}>s</span>li<span className="op__q" style={{ '--i': "38" } as CSSProperties}>p</span> <span className="op__q" style={{ '--i': "39" } as CSSProperties}>p</span>a<span className="op__q" style={{ '--i': "40" } as CSSProperties}>s</span><span className="op__q" style={{ '--i': "41" } as CSSProperties}>t</span>.</p>
        <div className="op__note">
          <p className="m-text">It creeps in so slowly that most people wait about ten years before booking a test. Ours takes an hour, costs nothing and shows you exactly which sounds you have been missing.</p>
          <div className="op__note-actions">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Book a free test</span>
              <span className="m-btn__dot" aria-hidden="true" />
            </a>
            {" "}
            <a className="m-link" href="#test">What happens at the test</a>
          </div>
        </div>
        <div className="m-frame op__card">
          <img src="https://images.unsplash.com/photo-1639195612006-b78f028c552a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aGVhcmluZyUyMGFpZCUyMGVhcnxlbnwxfDF8fHwxNzkxNDY3MjI3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="A small receiver-in-canal hearing aid tucked behind a man's ear, almost hidden by his hair" width="1600" height="2400" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
