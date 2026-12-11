import type { CSSProperties } from 'react';

/** cold: "The water doesn't close for winter": green ground, a swimmer photo, a sauna photo, a short list of seasons and prices and a join button */
export default function Cold() {
  return (
    <section id="cold" data-8b-section="cold" aria-labelledby="cold-title">
      <div className="cd-wrap u-wrap m-surface-5">
        <div className="cd-text">
          <h2 className="m-text-3" id="cold-title" data-8b-motion="rise" data-8b-enter="90%">The water doesn't close for winter</h2>
          <p className="m-text-7" data-8b-motion="rise" data-8b-enter="90%">From October to April the heating goes off and the lido becomes a cold-water club. Swim a width or a mile, then thaw out in the wood-fired sauna on the deck.</p>
          <dl className="cd-list m-text">
            <div>
              <dt>Season</dt>
              <dd>October to April</dd>
            </div>
            <div>
              <dt>Sauna</dt>
              <dd>Thursday to Sunday, 7:00–19:00</dd>
            </div>
            <div>
              <dt>Dip and sauna</dt>
              <dd className="m-text-8">£8</dd>
            </div>
            <div>
              <dt>Cold club, whole season</dt>
              <dd className="m-text-8">£60</dd>
            </div>
          </dl>
          <p>
            <a className="m-btn-2" href="#prices">
              <span className="m-btn-2__label">Join the cold club</span>
            </a>
          </p>
        </div>
        <div className="cd-media">
          <div className="m-photo cd-wide">
            <img loading="lazy" src="https://images.unsplash.com/photo-1701854305546-3a93741e3b37?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGNvbGQlMjB3YXRlciUyMHN3aW1taW5nJTIwd2ludGVyfGVufDF8MHx8fDE3OTE0NTQzNzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" width="1100" height="733" alt="A swimmer in still, icy water with snow on the far bank" />
          </div>
          {" "}
          <span className="m-photo-2 cd-round">
            <img loading="lazy" src="https://images.unsplash.com/photo-1757937176646-d943553b5f09?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fG91dGRvb3IlMjBzYXVuYXxlbnwxfDB8fHwxNzkxNDU0MzczfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" width="600" height="375" alt="Wooden sauna cabins with glass fronts on a grassy bank" />
          </span>
          {" "}
          <span className="m-badge-2 cd-badge" data-8b-motion="stick" style={{ '--stick-rotate-to': "8deg" } as CSSProperties}>4–12° in winter</span>
          {" "}
          <svg className="m-spark cd-spark" viewBox="0 0 40 40" data-8b-motion="spark" aria-hidden="true" data-8b-enter="90%" data-8b-items=":scope > path">
            <path d="M20 3v9" pathLength="1" />
            <path d="M5 11l7 6" pathLength="1" />
            <path d="M35 11l-7 6" pathLength="1" />
          </svg>
        </div>
      </div>
    </section>
  );
}
