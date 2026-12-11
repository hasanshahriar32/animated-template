/** opening: lemon screen: a small question, a big headline with a photo chip, a paragraph and two buttons (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" className="opening">
      <div className="opening__second">
        <div className="opening__ribbons" aria-hidden="true">
          <div className="ribbons__set" data-8b-items=":scope > .ribbon">
            <span className="ribbon" />
            <span className="ribbon" />
            <span className="ribbon" />
            <span className="ribbon" />
            <span className="ribbon" />
            <span className="ribbon" />
            <span className="ribbon" />
            <span className="ribbon" />
            <span className="ribbon" />
          </div>
          {" "}
          <span className="ribbons__veil" />
        </div>
        <div className="opening__copy">
          <p className="m-text-3">So what happens before noon?</p>
          <h1 id="opening-title" className="m-text-2 opening__sentence">Plums are becoming sorbet <span className="m-chip opening__chip"><img fetchPriority="high" src="https://images.unsplash.com/photo-1644288770834-f0d20dc0ef8f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHdhZmZsZSUyMGNvbmVzfGVufDF8MXx8fDE3OTE0NDAxMzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=120&q=60" alt="Two scoops of purple sorbet in a waffle cone" width="600" height="400" /></span> the coldest way to eat October.</h1>
          <p className="m-text opening__about">Melty is a twelve-seat parlour on Example Street. Every morning we cook whatever the market had into twelve small batches, and when a tub is scraped clean, that flavour is done until next year.</p>
          <div className="opening__cta">
            <a className="m-btn" href="#flavours">
              <span className="m-btn__label">See this week’s flavours</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </span>
            </a>
            <a className="m-link m-text-3" href="#morning">How a batch is made</a>
          </div>
        </div>
      </div>
    </section>
  );
}
