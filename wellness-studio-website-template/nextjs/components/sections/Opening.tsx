import IdleBand from '@/components/ui/IdleBand';

/** opening: a running band of four member quotes, a black column with the numeral 1, the heading "Practise for free, wherever you are!", two buttons and three free ways to practise (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="op" data-8b-section="opening">
      <div className="op-next">
        <IdleBand>
          <ul className="op-band__track" data-8b-items=":scope > li">
            <li className="op-band__item m-text-7">“I stopped saying fine.” <span className="op-band__who">Lea, 34</span><svg className="m-ast" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false"><path d="M-8-48h16v96h-16z" /><path d="M-8-48h16v96h-16z" transform="rotate(60)" /><path d="M-8-48h16v96h-16z" transform="rotate(-60)" /></svg></li>
            <li className="op-band__item m-text-7">“My team argues better now.” <span className="op-band__who">Omar, 41</span><svg className="m-ast" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false"><path d="M-8-48h16v96h-16z" /><path d="M-8-48h16v96h-16z" transform="rotate(60)" /><path d="M-8-48h16v96h-16z" transform="rotate(-60)" /></svg></li>
            <li className="op-band__item m-text-7">“Thursdays are my reset.” <span className="op-band__who">Priya, 27</span><svg className="m-ast" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false"><path d="M-8-48h16v96h-16z" /><path d="M-8-48h16v96h-16z" transform="rotate(60)" /><path d="M-8-48h16v96h-16z" transform="rotate(-60)" /></svg></li>
            <li className="op-band__item m-text-7">“Six weeks, thirty new words.” <span className="op-band__who">Jonas, 52</span><svg className="m-ast" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false"><path d="M-8-48h16v96h-16z" /><path d="M-8-48h16v96h-16z" transform="rotate(60)" /><path d="M-8-48h16v96h-16z" transform="rotate(-60)" /></svg></li>
          </ul>
        </IdleBand>
        <div className="op-grid">
          <div className="op-num">
            <span className="op-num__ink" />
            {" "}
            <p className="op-num__n m-text-6">1.</p>
          </div>
          <div className="op-main">
            <h1 id="opening-title" className="m-text-2 op-h2"><span className="m-text-2__line">Practise for free,</span> <span className="m-text-2__line">wherever you are!</span></h1>
            <div className="op-actions">
              <a className="m-btn" href="#course">
                <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="3.5" y="5" width="17" height="15.5" />
                  <path d="M3.5 10h17M8 3v4M16 3v4" />
                </svg>
                <span className="m-btn__label">Book a class</span>
              </a>
              {" "}
              <a className="m-btn-2" href="#live">
                <svg className="m-btn-2__icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M8 5.5v13l10.5-6.5z" />
                </svg>
                <span className="m-btn-2__label">Watch live</span>
              </a>
            </div>
            <ul className="op-cards" data-8b-items=":scope > li">
              <li className="m-surface op-card">
                <span className="m-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="2.4" />
                    <path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14" />
                  </svg>
                </span>
                {" "}
                <h3 className="m-text-4">Thursday Live</h3>
                <p className="m-text-5">One feeling, unpacked for an hour on Twitch, with your questions read out from the chat.</p>
              </li>
              <li className="m-surface op-card">
                <span className="m-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="13.5" r="7" />
                    <path d="M12 13.5V9.5M9.5 3h5M18 6.5l1.6-1.6" />
                  </svg>
                </span>
                {" "}
                <h3 className="m-text-4">Minute Drills</h3>
                <p className="m-text-5">Sixty-second exercises on TikTok for the queue, the bus and the minute before a hard call.</p>
              </li>
              <li className="m-surface op-card">
                <span className="m-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="6.5" r="2.5" />
                    <circle cx="5.8" cy="16.5" r="2.5" />
                    <circle cx="18.2" cy="16.5" r="2.5" />
                    <path d="M10.6 8.7 7.2 14.3M13.4 8.7l3.4 5.6M8.3 16.5h7.4" />
                  </svg>
                </span>
                {" "}
                <h3 className="m-text-4">Sunday Circle</h3>
                <p className="m-text-5">An open group where members post one honest sentence a week, and nobody tries to fix it.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
