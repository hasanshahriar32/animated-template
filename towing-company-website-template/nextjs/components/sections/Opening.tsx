import type { CSSProperties } from 'react';

/** opening: two screens: a yellow panel with the headline, a photo with the wordmark and a postcode arrival checker; then a grey statement screen with a small photo (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="op" data-8b-section="opening">
      <div className="op__screen op__screen--1">
        <div className="op__traffic" aria-hidden="true">
          <span style={{ '--w': "180px", '--d': "13s", '--delay': "-2s", '--x': "12vw" } as CSSProperties} />
          <span style={{ '--w': "120px", '--d': "9s", '--delay': "-6s", '--x': "48vw" } as CSSProperties} />
          <span style={{ '--w': "260px", '--d': "17s", '--delay': "-11s", '--x': "64vw" } as CSSProperties} />
          <span style={{ '--w': "90px", '--d': "11s", '--delay': "-3.5s", '--x': "86vw" } as CSSProperties} />
        </div>
        <div className="op__panel">
          <div className="op__head">
            <h1 className="op__title m-text-3">
              <span className="op__line">
                <span className="op__in">Stuck?</span>
              </span>
              <span className="op__line">
                <span className="op__in">We're on</span>
              </span>
              <span className="op__line">
                <span className="op__in">the way.</span>
              </span>
            </h1>
            <p className="op__caption m-text-5">24-hour breakdown and recovery across West Yorkshire.</p>
          </div>
          <p className="op__lead m-text-2">Roadside repairs, jump starts and towing for cars, vans and motorbikes. One call, one crew, one fixed price.</p>
          <div className="op__links">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">
              <span className="m-link__label">Call 0113 000 0000</span>
              <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 13 13 3M5 3h8v8" />
              </svg>
            </a>
            {" "}
            <a className="m-link" href="#services">
              <span className="m-link__label">See what we fix</span>
              <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 13 13 3M5 3h8v8" />
              </svg>
            </a>
          </div>
        </div>
        <div className="op__side">
          <figure className="op__frame">
            <div className="op__zoom">
              <div className="op__move">
                <img className="op__photo" src="https://images.unsplash.com/photo-1624896175380-459563bc5749?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29tYW4lMjB3YWl0aW5nJTIwYnklMjBicm9rZW4lMjBjYXJ8ZW58MXwxfHx8MTc5MTU3MDg5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" width="1600" height="2400" alt="A driver standing beside his stopped car on a long wet road through pine forest" fetchPriority="high" />
              </div>
            </div>
            {" "}
            <svg className="op__mark" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M6 6 25 25M25 11v14H11M58 6 39 25M39 11v14h14M6 58l19-19M25 53V39H11M58 58 39 39M39 53V39h14" />
            </svg>
            {" "}
            <p className="op__word" style={{ '--len': "5" } as CSSProperties}>Winch</p>
          </figure>
          <form data-8b-placeholder="form" className="op__check" id="arrival">
            <h2 className="m-text-6">Find your nearest crew</h2>
            <div className="op__fields">
              <label className="m-field">
                <span className="m-field__label">Your postcode</span>
                <input className="m-field__control" name="postcode" type="text" autoComplete="postal-code" placeholder="Enter your postcode to get started" />
              </label>
              {" "}
              <button className="m-btn" type="submit">
                <span className="m-btn__label">Check arrival time</span>
                <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                  <circle cx="7" cy="7" r="5" />
                  <path d="m11 11 4 4" />
                </svg>
              </button>
            </div>
            <p className="op__answer m-text" aria-live="polite" />
            {" "}
            <template data-state="found" dangerouslySetInnerHTML={{ __html: "The nearest crew to {town} is about {minutes} minutes away. Call 0113 000 0000 and they set off." }} />
            {" "}
            <template data-state="outside" dangerouslySetInnerHTML={{ __html: "{code} is outside our patch, but call us anyway: we will find a crew that covers it." }} />
            {" "}
            <template data-state="invalid" dangerouslySetInnerHTML={{ __html: "Type the first half of your postcode, like LS12 or HX1." }} />
          </form>
        </div>
      </div>
      <div className="op__screen op__screen--2">
        <div className="op__flood" aria-hidden="true" />
        <p className="op__statement m-text-4"><span className="op__sline">Breakdowns don't</span> <span className="op__sline">book ahead, so</span> <span className="op__sline">fourteen crews</span> <span className="op__sline">work the county's</span> <span className="op__sline">roads day and night</span> <span className="op__sline">and a flat battery</span> <span className="op__sline">costs you an hour,</span> <span className="op__sline">not the whole day.</span></p>
        <figure className="op__aside">
          <div className="op__thumb">
            <img src="https://images.unsplash.com/photo-1554220352-e9ef073df070?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdvbWFuJTIwd2FpdGluZyUyMGJ5JTIwYnJva2VuJTIwY2FyfGVufDF8MXx8fDE3OTE1NzA4OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" width="1600" height="2400" alt="A woman in a black hood waiting beside her car in the cold" loading="lazy" />
          </div>
          <figcaption className="m-text-5">Every call answered by a person in Leeds, never a menu.</figcaption>
        </figure>
      </div>
    </section>
  );
}
