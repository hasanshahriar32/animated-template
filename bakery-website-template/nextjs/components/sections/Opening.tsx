/** opening: first screen: pale cyan panel with the headline "Six bakes. One box. Still warm.", an intro, a Build your box button and a tray of six bake cards with prices (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="o-inside m-surface" id="october">
        <div className="o-lidpanel o-print">
          <h1 className="m-text-2">Six bakes. One box. <span className="o-chip">Still warm.</span></h1>
          <p className="m-text">October’s six joined the counter on the 1st. Pre-order by 8&nbsp;pm, collect from 7&nbsp;am, or let us ride your box over to anywhere within three miles.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Build your box</span>
            <span className="m-btn__lid" aria-hidden="true">
              <svg viewBox="0 0 16 16">
                <path d="M2 8h11M9 3.5 13.5 8 9 12.5" />
              </svg>
            </span>
          </a>
          {" "}
          <p className="m-text-4 o-lidnote">Picked by the 4&nbsp;am crew.</p>
        </div>
        <ul className="o-tray" data-8b-items=":scope > .m-card">
          <li className="m-card">
            <div className="m-card__photo">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1619540158662-bb74607515f2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNyb2lzc2FudHxlbnwxfDF8fHwxNzkxMzY1NTcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" alt="Butter croissants on a yellow plate beside a cup of coffee" width="800" height="1000" />
            </div>
            <ul className="m-card__tags">
              <li className="m-badge-2">Classic</li>
              <li className="m-badge">Vegetarian</li>
            </ul>
            <h3 className="m-text-3">Butter croissant</h3>
            <p className="m-text m-card__copy">Seventy-two layers and one very early morning.</p>
            {" "}
            <span className="m-text-5 o-price">$4.50</span>
          </li>
          <li className="m-card">
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1588079910782-1177c63bbab2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmFia2F8ZW58MXwxfHx8MTc5MTM2NTYzM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="A ring of chocolate babka on a white plate" width="800" height="1000" />
            </div>
            <ul className="m-card__tags">
              <li className="m-badge-2">New</li>
              <li className="m-badge">Nuts</li>
            </ul>
            <h3 className="m-text-3">Chocolate hazelnut babka</h3>
            <p className="m-text m-card__copy">Twisted, glossy and impossible to share.</p>
            {" "}
            <span className="m-text-5 o-price">$7.00</span>
          </li>
          <li className="m-card">
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1621792955531-6a7388b9d72f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Zm9jYWNjaWF8ZW58MXwxfHx8MTc5MTM2NTYzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Squares of olive oil focaccia stacked on a plate" width="800" height="1000" loading="lazy" />
            </div>
            <ul className="m-card__tags">
              <li className="m-badge">Vegan</li>
            </ul>
            <h3 className="m-text-3">Olive oil focaccia</h3>
            <p className="m-text m-card__copy">Dimpled by hand, finished with flaky salt.</p>
            {" "}
            <span className="m-text-5 o-price">$5.00</span>
          </li>
          <li className="m-card">
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1686207855146-c3ffe2166d40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2lubmFtb24lMjBidW58ZW58MXwxfHx8MTc5MTM2NTU3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Glazed cinnamon swirls cooling on a wire rack" width="800" height="1000" loading="lazy" />
            </div>
            <ul className="m-card__tags">
              <li className="m-badge-2">New</li>
              <li className="m-badge">Vegetarian</li>
            </ul>
            <h3 className="m-text-3">Maple cinnamon swirl</h3>
            <p className="m-text m-card__copy">Maple glaze over a brown-sugar heart.</p>
            {" "}
            <span className="m-text-5 o-price">$4.75</span>
          </li>
          <li className="m-card">
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1588412726439-c4b579e96000?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZydWl0JTIwdGFydHxlbnwxfDF8fHwxNzkxMzY1NjM1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="A berry tart on a blue plate on a café table" width="800" height="1000" loading="lazy" />
            </div>
            <ul className="m-card__tags">
              <li className="m-badge">Seasonal</li>
            </ul>
            <h3 className="m-text-3">Blackberry &amp; bay tart</h3>
            <p className="m-text m-card__copy">The last berries of summer on almond cream.</p>
            {" "}
            <span className="m-text-5 o-price">$6.00</span>
          </li>
          <li className="m-card">
            <div className="m-card__photo">
              <img src="https://images.unsplash.com/photo-1774126632203-16553cdb3a0a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZnJ1aXQlMjB0YXJ0fGVufDF8MXx8fDE3OTEzNjU2MzV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="A fig tartlet on a white plate" width="800" height="1000" loading="lazy" />
            </div>
            <ul className="m-card__tags">
              <li className="m-badge-2">New</li>
              <li className="m-badge">Seasonal</li>
            </ul>
            <h3 className="m-text-3">Fig &amp; honey tartlet</h3>
            <p className="m-text m-card__copy">Roasted figs, wildflower honey, short crust.</p>
            {" "}
            <span className="m-text-5 o-price">$5.50</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
