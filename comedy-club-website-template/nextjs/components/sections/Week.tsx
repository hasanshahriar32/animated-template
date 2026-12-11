/** week: seven nights as seven capsule rows: day, show name, one line, time and price, a small photo and a Book link (animation: scene:week) */
export default function Week() {
  return (
    <section id="week" data-8b-section="week">
      <div className="wk__head">
        <h2 className="m-text-2 wk__title" data-8b-motion="arrowLine">
          <span className="ln">Seven nights, </span>
          <span className="ln"><svg className="ar ar--down" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1v38M2 25l14 14 14-14" /></svg> seven crowds</span>
        </h2>
        <p className="m-text-5 wk__lead">Every night in the arch has its own temperature. Pick the one that sounds like you, or the one that very much doesn’t.</p>
      </div>
      <ol className="wk__list" data-8b-items=":scope > .wk__row" data-8b-fixed="7">
        <li className="wk__row">
          <span className="wk__fill" aria-hidden="true" />
          {" "}
          <span className="wk__day">Mon</span>
          {" "}
          <h3 className="m-text-2 wk__name">Fresh Meat</h3>
          <p className="wk__what">Open mic. Twelve new comics, five minutes each, one very kind MC.</p>
          <p className="m-text-3 wk__when">20:00 · £3</p>
          <figure className="m-frame wk__pic">
            <img src="https://images.unsplash.com/photo-1631220706319-657942774d02?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWljcm9waG9uZSUyMHN0YWdlJTIwc3BvdGxpZ2h0JTIwZGFya3xlbnwxfDB8fHwxNzkxNDU1NTM3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A microphone in front of rows of empty red seats" width="1600" height="1200" loading="lazy" />
          </figure>
          {" "}
          <a className="m-link wk__book" href="#openmic">
            <span className="m-link__label">Book</span>
            <span className="u-sr"> Fresh Meat, Monday</span>
            <svg className="m-link__arrow" viewBox="0 0 24 16" aria-hidden="true">
              <path d="M1 8h20M14 1l7 7-7 7" />
            </svg>
          </a>
        </li>
        <li className="wk__row">
          <span className="wk__fill" aria-hidden="true" />
          {" "}
          <span className="wk__day">Tue</span>
          {" "}
          <h3 className="m-text-2 wk__name">Yes, And</h3>
          <p className="wk__what">Improv. You shout the suggestions, six people build a show out of them.</p>
          <p className="m-text-3 wk__when">20:00 · £8</p>
          <figure className="m-frame wk__pic">
            <img src="https://images.unsplash.com/photo-1740867650660-e1a0a677e666?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aW1wcm92JTIwdGhlYXRyZSUyMGFjdG9ycyUyMHN0YWdlfGVufDF8MHx8fDE3OTE0NTU2MjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Performers on a bright strip of stage in the dark" width="1600" height="1200" loading="lazy" />
          </figure>
          {" "}
          <a className="m-link wk__book" href="#visit">
            <span className="m-link__label">Book</span>
            <span className="u-sr"> Yes, And, Tuesday</span>
            <svg className="m-link__arrow" viewBox="0 0 24 16" aria-hidden="true">
              <path d="M1 8h20M14 1l7 7-7 7" />
            </svg>
          </a>
        </li>
        <li className="wk__row">
          <span className="wk__fill" aria-hidden="true" />
          {" "}
          <span className="wk__day">Wed</span>
          {" "}
          <h3 className="m-text-2 wk__name">Work in Progress</h3>
          <p className="wk__what">Headliners testing new hours with notebooks on stage. Half the jokes die.</p>
          <p className="m-text-3 wk__when">20:00 · £10</p>
          <figure className="m-frame wk__pic">
            <img src="https://images.unsplash.com/photo-1652000583362-17a59b474578?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3RhbmQlMjB1cCUyMGNvbWVkaWFuJTIwbWljcm9waG9uZXxlbnwxfDF8fHwxNzkxNDU1NTAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A classic microphone in a beam of stage light" width="1600" height="2400" loading="lazy" />
          </figure>
          {" "}
          <a className="m-link wk__book" href="#visit">
            <span className="m-link__label">Book</span>
            <span className="u-sr"> Work in Progress, Wednesday</span>
            <svg className="m-link__arrow" viewBox="0 0 24 16" aria-hidden="true">
              <path d="M1 8h20M14 1l7 7-7 7" />
            </svg>
          </a>
        </li>
        <li className="wk__row">
          <span className="wk__fill" aria-hidden="true" />
          {" "}
          <span className="wk__day">Thu</span>
          {" "}
          <h3 className="m-text-2 wk__name">The Late Show</h3>
          <p className="wk__what">Four comics and an MC for people who have had a long day.</p>
          <p className="m-text-3 wk__when">20:00 · £14</p>
          <figure className="m-frame wk__pic">
            <img src="https://images.unsplash.com/photo-1713552108044-03a6e04139d6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29tZWR5JTIwY2x1YiUyMGF1ZGllbmNlJTIwbGF1Z2hpbmd8ZW58MXwwfHx8MTc5MTQ1NTUwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="A packed audience laughing in black and white" width="1600" height="1067" loading="lazy" />
          </figure>
          {" "}
          <a className="m-link wk__book" href="#tonight">
            <span className="m-link__label">Book</span>
            <span className="u-sr"> The Late Show, Thursday</span>
            <svg className="m-link__arrow" viewBox="0 0 24 16" aria-hidden="true">
              <path d="M1 8h20M14 1l7 7-7 7" />
            </svg>
          </a>
        </li>
        <li className="wk__row">
          <span className="wk__fill" aria-hidden="true" />
          {" "}
          <span className="wk__day">Fri</span>
          {" "}
          <h3 className="m-text-2 wk__name">Big Friday</h3>
          <p className="wk__what">The full bill: MC, three acts and a headliner. Usually sold out by Wednesday.</p>
          <p className="m-text-3 wk__when">19:30 · £18</p>
          <figure className="m-frame wk__pic">
            <img src="https://images.unsplash.com/photo-1699616039112-28589f3c29c1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y29tZWR5JTIwY2x1YiUyMGF1ZGllbmNlJTIwbGF1Z2hpbmd8ZW58MXwwfHx8MTc5MTQ1NTUwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Friends in the crowd laughing so hard they hold their faces" width="1600" height="1067" loading="lazy" />
          </figure>
          {" "}
          <a className="m-link wk__book" href="#visit">
            <span className="m-link__label">Book</span>
            <span className="u-sr"> Big Friday</span>
            <svg className="m-link__arrow" viewBox="0 0 24 16" aria-hidden="true">
              <path d="M1 8h20M14 1l7 7-7 7" />
            </svg>
          </a>
        </li>
        <li className="wk__row">
          <span className="wk__fill" aria-hidden="true" />
          {" "}
          <span className="wk__day">Sat</span>
          {" "}
          <h3 className="m-text-2 wk__name">Double Saturday</h3>
          <p className="wk__what">Two shows, one line-up, two different crowds. The late one is louder.</p>
          <p className="m-text-3 wk__when">19:00 &amp; 22:00 · £20</p>
          <figure className="m-frame wk__pic">
            <img src="https://images.unsplash.com/photo-1698932632711-6a77d59c4168?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNvbWVkeSUyMGNsdWIlMjBhdWRpZW5jZSUyMGxhdWdoaW5nfGVufDF8MHx8fDE3OTE0NTU1MDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="An audience in blue light watching the stage" width="1600" height="1067" loading="lazy" />
          </figure>
          {" "}
          <a className="m-link wk__book" href="#visit">
            <span className="m-link__label">Book</span>
            <span className="u-sr"> Double Saturday</span>
            <svg className="m-link__arrow" viewBox="0 0 24 16" aria-hidden="true">
              <path d="M1 8h20M14 1l7 7-7 7" />
            </svg>
          </a>
        </li>
        <li className="wk__row">
          <span className="wk__fill" aria-hidden="true" />
          {" "}
          <span className="wk__day">Sun</span>
          {" "}
          <h3 className="m-text-2 wk__name">Sunday Roast</h3>
          <p className="wk__what">Roast battles. Comics insult each other in rounds and you pick the winner.</p>
          <p className="m-text-3 wk__when">19:00 · £10</p>
          <figure className="m-frame wk__pic">
            <img src="https://images.unsplash.com/photo-1701858986056-c740b7309e89?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZnJpZW5kcyUyMHRlYXNpbmclMjBlYWNoJTIwb3RoZXIlMjBsYXVnaGluZ3xlbnwxfDB8fHwxNzkxNDU1NjI1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Two friends laughing at each other on a bench" width="1600" height="1067" loading="lazy" />
          </figure>
          {" "}
          <a className="m-link wk__book" href="#visit">
            <span className="m-link__label">Book</span>
            <span className="u-sr"> Sunday Roast</span>
            <svg className="m-link__arrow" viewBox="0 0 24 16" aria-hidden="true">
              <path d="M1 8h20M14 1l7 7-7 7" />
            </svg>
          </a>
        </li>
      </ol>
    </section>
  );
}
