import OpeningSection from '@/components/ui/OpeningSection';
import OpeningSearch from '@/components/ui/OpeningSearch';

/** opening: a dusk photo window with the heading set behind a cabin, a stay finder pill, floating cards and a rail; below it the sentence "Lights Out. Sky On." (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection>
      <div className="op__stage">
        <div className="op__rim" aria-hidden="true" />
        <div className="op__window">
          <div className="op__in-media">
            <div className="op__layer op__bg">
              <div className="op__drift">
                <img src="https://images.unsplash.com/photo-1781795095622-ca97592f416a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z2xhc3MlMjBjYWJpbiUyMHNub3clMjBkdXNrfGVufDF8MHx8fDE3OTE0MTMyNzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A long black timber cabin with a lit wall of glass on a snowfield at dusk, mountains on both sides" width="1600" height="1200" fetchPriority="high" />
                {" "}
                <span className="op__glow" aria-hidden="true" />
                {" "}
                <span className="op__shade" aria-hidden="true" />
              </div>
            </div>
            <div className="op__title-wrap">
              <h1 className="m-text-2 op__title" id="opening-title">Out Past<br /> The Lights</h1>
            </div>
            <div className="op__layer op__fg" aria-hidden="true">
              <div className="op__drift">
                <img src="https://images.unsplash.com/photo-1781795095622-ca97592f416a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z2xhc3MlMjBjYWJpbiUyMHNub3clMjBkdXNrfGVufDF8MHx8fDE3OTE0MTMyNzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1200" />
                {" "}
                <span className="op__glow" />
                {" "}
                <span className="op__shade" />
              </div>
            </div>
          </div>
          <div className="op__dusk" aria-hidden="true" />
          {" "}
          <img className="op__night" src="https://images.unsplash.com/photo-1662747975359-9c40ddd55551?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWlsa3klMjB3YXklMjBkZXNlcnR8ZW58MXwwfHx8MTc5MTQxMzI3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" fetchPriority="low" />
        </div>
        <div className="op__ui">
          <div className="op__in-rail">
            <nav className="op__rail" aria-label="Sections">
              <ul data-8b-items=":scope > li">
                <li>
                  <a className="m-icon" href="#opening" aria-current="true">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 11.5 12 5l8 6.5V20h-5.5v-5h-5v5H4z" />
                    </svg>
                    <span className="sr-only">Top of the page</span>
                  </a>
                </li>
                <li>
                  <a className="m-icon" href="#stays">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="11" cy="11" r="6" />
                      <path d="m20 20-4.5-4.5" />
                    </svg>
                    <span className="sr-only">Find a stay</span>
                  </a>
                </li>
                <li>
                  <a className="m-icon" href="#ridges">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" />
                    </svg>
                    <span className="sr-only">The four ridges</span>
                  </a>
                </li>
                <li>
                  <a className="m-icon" href="#contact">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M5 5h14v10H10l-5 4z" />
                    </svg>
                    <span className="sr-only">Write to us</span>
                  </a>
                </li>
                <li>
                  <a className="op__avatar" href="#hosts">
                    <img src="https://images.unsplash.com/photo-1605762830970-ab1104c9b0a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d29tYW4lMjBoaWtlciUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNDEzMzcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Mara, the Snowline host" width="1600" height="2178" />
                  </a>
                </li>
              </ul>
              <ul data-8b-items=":scope > li">
                <li>
                  <a className="m-icon" href="#arrival">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 20c0-5 12-3 12-9S8 8 8 4" />
                      <circle cx="8" cy="4" r="1" />
                      <circle cx="6" cy="20" r="1" />
                    </svg>
                    <span className="sr-only">Getting there</span>
                  </a>
                </li>
                <li>
                  <a className="m-icon" href="#night">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />
                    </svg>
                    <span className="sr-only">One night</span>
                  </a>
                </li>
                <li>
                  <a className="m-icon" href="#faq">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="8" />
                      <path d="M9.8 9.6a2.3 2.3 0 1 1 3.2 2.1c-.7.3-1 .8-1 1.5v.6M12 16.6v.1" />
                    </svg>
                    <span className="sr-only">Questions</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
          <div className="op__in-search">
            <OpeningSearch />
          </div>
          <div className="op__in-lead">
            <p className="m-text op__lead">Glass-walled cabins, domes and pods set alone on four dark-sky ridges of the high desert. Arrive before sunset and let the sky do the rest.</p>
          </div>
          <div className="op__in-card-l">
            <article className="m-surface op__card-l">
              <h2 className="m-text-4">Find Your Own Ridge</h2>
              <p className="m-text">Every stay faces open sky, 400 metres from the next. Pick a ridge, a roof and the nights.</p>
              <div className="op__count">
                <p>
                  <span className="op__figure">38</span>
                  <span className="m-text-5">stays on four ridges</span>
                </p>
                <ul className="op__thumbs" data-8b-items=":scope > li">
                  <li>
                    <img srcSet="https://images.unsplash.com/photo-1783696521772-e3ba2c4ef0b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60 1020w, https://images.unsplash.com/photo-1783696521772-e3ba2c4ef0b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60 1290w" sizes="(max-width: 767px) 340px, 101vw" src="https://images.unsplash.com/photo-1783696521772-e3ba2c4ef0b5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60" alt="A glass dome lit from inside at night" width="1600" height="1067" />
                  </li>
                  <li>
                    <img srcSet="https://images.unsplash.com/photo-1762255126293-7bd86413780d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60 1020w, https://images.unsplash.com/photo-1762255126293-7bd86413780d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60 1290w" sizes="(max-width: 767px) 340px, 101vw" src="https://images.unsplash.com/photo-1762255126293-7bd86413780d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60" alt="Inside a shell pod with a curved window" width="1600" height="1067" />
                  </li>
                  <li>
                    <img srcSet="https://images.unsplash.com/photo-1774013710285-1456e49581f7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60 1020w, https://images.unsplash.com/photo-1774013710285-1456e49581f7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60 1290w" sizes="(max-width: 767px) 340px, 101vw" src="https://images.unsplash.com/photo-1774013710285-1456e49581f7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z2xhbXBpbmclMjB0ZW50JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQxMzI3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1290&amp;q=60" alt="A canvas suite lit by a bedside lamp" width="1600" height="1067" />
                  </li>
                </ul>
                {" "}
                <a className="m-icon" href="#ridges">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                  <span className="sr-only">See the four ridges</span>
                </a>
              </div>
            </article>
          </div>
          <div className="op__in-card-r">
            <article className="m-surface-2 op__card-r">
              <div className="op__card-head">
                <h2 className="m-text-4">Snowline Cabin No.&nbsp;4</h2>
                {" "}
                <a className="m-icon" href="#stays">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                  <span className="sr-only">See the Rim Cabin</span>
                </a>
              </div>
              <p className="m-text-5 op__addr">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-6-5.4-6-11a6 6 0 0 1 12 0c0 5.6-6 11-6 11z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
                <span>Snowline Ridge, Eastern Sierra</span>
              </p>
              <p className="m-text">A black timber cabin with one wall of glass facing the range. Wood stove, deep bath and a bed you can watch the sky from.</p>
              <ul className="op__specs" data-8b-items=":scope > li">
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
                  </svg>
                  <span>34 m² inside</span>
                </li>
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 16h18M5 16V9h14v7M3 16v3M21 16v3" />
                  </svg>
                  <span>60 m² deck</span>
                </li>
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 18V8M3 14h18v4M21 14v-2a3 3 0 0 0-3-3h-7v5" />
                  </svg>
                  <span>1 king bed</span>
                </li>
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21c-3.3 0-6-2.4-6-5.6 0-3.6 3.4-5.2 3.4-9.4 2.8 1.6 4.2 3.8 4.2 6 1-.6 1.6-1.6 1.8-2.8 1.6 1.6 2.6 3.6 2.6 6.2 0 3.2-2.7 5.6-6 5.6z" />
                  </svg>
                  <span>Wood stove</span>
                </li>
              </ul>
            </article>
          </div>
          {" "}
          <span className="op__seal" aria-hidden="true">
            <span className="m-mark" />
          </span>
        </div>
      </div>
      <div className="op__night-screen">
        <img className="op__night-photo" src="https://images.unsplash.com/photo-1662747975359-9c40ddd55551?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWlsa3klMjB3YXklMjBkZXNlcnR8ZW58MXwwfHx8MTc5MTQxMzI3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="The Milky Way over a dark desert with a few warm camp lights on the horizon" width="1600" height="1067" fetchPriority="low" />
        {" "}
        <div className="op__night-copy">
          <h2 className="m-text-3" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">Lights Out.<br /> Sky On.</h2>
          <p className="m-text-6">No streetlights for forty miles, amber lamps at knee height and glass over every bed. Our four ridges sit under some of the darkest skies left in the country, and we keep them that way.</p>
          {" "}
          <a className="m-link" href="#night">Spend one night with us, light by light</a>
        </div>
      </div>
    </OpeningSection>
  );
}
