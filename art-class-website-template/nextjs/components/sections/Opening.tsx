/** opening: first screen with a two-line headline, intro, taster button and handwritten notes round a small framed photo that opens to full screen; then a dark statement screen (animation: scene:opening-dive) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-stage">
        <div className="op-sheet l-grid">
          <div className="op-head">
            <h1 className="op-title m-text-2" id="opening-title">
              <span className="op-line">Every <span className="op-mark">stroke</span></span>
              <span className="op-line">has an order</span>
            </h1>
            <p className="op-sub m-text">Drawing and calligraphy classes for grown-ups in Glasgow — evenings and weekends, eight to a table, no talent test.</p>
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a free taster</span>
              </a>
              {" "}
              <a className="m-link" href="#courses">See the five courses</a>
            </div>
          </div>
          <p className="op-note op-note--a m-text-3">pull the nib, never push it</p>
          <p className="op-note op-note--b m-text-3">nib at 45°, x-height five nibs tall</p>
          <p className="op-note op-note--c m-text-3">remind: wobbly lines still count</p>
          <div className="op-slot" aria-hidden="true" />
          <p className="op-caption m-text-3">next term starts 12 January</p>
        </div>
        <div className="op-window">
          <div className="op-pan">
            <picture>
              {" "}
              <source media="(max-width: 700px)" srcSet="https://images.unsplash.com/photo-1597402173627-95df96e45536?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aXRhbGljJTIwY2FsbGlncmFwaHl8ZW58MXwwfHx8MTc5MTQ3MTIyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;h=1280&amp;q=60" width="640" height="1280" />
              {" "}
              <img srcSet="https://images.unsplash.com/photo-1597402173627-95df96e45536?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aXRhbGljJTIwY2FsbGlncmFwaHl8ZW58MXwwfHx8MTc5MTQ3MTIyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60 670w, https://images.unsplash.com/photo-1597402173627-95df96e45536?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aXRhbGljJTIwY2FsbGlncmFwaHl8ZW58MXwwfHx8MTc5MTQ3MTIyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1390&amp;q=60 1390w" sizes="(max-width: 767px) 223px, 109vw" src="https://images.unsplash.com/photo-1597402173627-95df96e45536?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aXRhbGljJTIwY2FsbGlncmFwaHl8ZW58MXwwfHx8MTc5MTQ3MTIyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1390&amp;q=60" alt="A hand holding a dip pen over a practice sheet lettered in several historical alphabets" width="1600" height="1067" fetchPriority="high" decoding="async" />
              {" "}
            </picture>
          </div>
          <div className="op-shade" />
        </div>
      </div>
      <div className="op-second l-ink">
        <div>
          <p className="op-statement m-text-2">Two hours a week, one sheet of paper and a tutor at your elbow.</p>
          <p className="op-small m-text">Most of our students last drew at school. By week ten they are lettering their own cards and drawing the view from the kitchen window.</p>
        </div>
      </div>
    </section>
  );
}
