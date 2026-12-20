/** opening: two screens: a hero headline with a photo that swells to full screen and flying plant labels, then a green glass lattice of eight department panes (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="op" data-8b-section="opening">
      <div className="op__intro">
        <h1 className="m-text-2 op__title"><span className="op__line">Plant Today.</span> <span className="op__line"><span className="m-mark">Bloom</span> All Year.</span></h1>
        <div className="op__aside">
          <p className="m-text-6 op__lead">A family garden centre and working nursery on Old Mill Lane: 1,400 plants on the benches, most of them grown in our own polytunnels.</p>
          <div className="op__actions">
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Plan a visit</span>
              <svg className="m-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h11m-4-4 4 4-4 4" />
              </svg>
            </a>
            {" "}
            <a className="m-btn-2" href="#seasons">
              <span className="m-btn-2__label">What's in season</span>
            </a>
          </div>
          <p className="m-text-5 op__trust"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7" /></svg>Open seven days · Free parking · Dogs welcome on leads</p>
        </div>
      </div>
      <div className="op__stage" data-8b-box="opening-stage@section">
        <div className="op__photo">
          <div className="op__lift">
            <div className="op__frame">
              <div className="op__zoom">
                <picture>
                  <source media="(max-width: 640px)" srcSet="https://images.unsplash.com/photo-1763973800065-e53671f3bab0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z3JlZW5ob3VzZSUyMGludGVyaW9yJTIwbHVzaCUyMHBsYW50c3xlbnwxfDB8fHwxNzkxNDc0NjQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;h=1430&amp;crop=focalpoint&amp;fp-x=.42&amp;fp-y=.5&amp;q=60" width="740" height="1430" />
                  <img srcSet="https://images.unsplash.com/photo-1763973800065-e53671f3bab0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z3JlZW5ob3VzZSUyMGludGVyaW9yJTIwbHVzaCUyMHBsYW50c3xlbnwxfDB8fHwxNzkxNDc0NjQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60 720w, https://images.unsplash.com/photo-1763973800065-e53671f3bab0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z3JlZW5ob3VzZSUyMGludGVyaW9yJTIwbHVzaCUyMHBsYW50c3xlbnwxfDB8fHwxNzkxNDc0NjQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1490&amp;q=60 1490w" sizes="(max-width: 767px) 240px, 116vw" className="op__img" alt="Palms, ferns and climbing plants growing under the white frames of a glass roof" fetchPriority="high" src="https://images.unsplash.com/photo-1763973800065-e53671f3bab0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z3JlZW5ob3VzZSUyMGludGVyaW9yJTIwbHVzaCUyMHBsYW50c3xlbnwxfDB8fHwxNzkxNDc0NjQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1490&amp;q=60" width="1200" height="820" />
                </picture>
              </div>
            </div>
            <ul className="op__chips">
              <li className="op__chip op__chip--hours">
                <span className="op__chip-in">
                  <span className="m-badge-3"><strong>9 till 6</strong>Open every day</span>
                </span>
              </li>
              <li className="op__chip op__chip--clinic">
                <span className="op__chip-in">
                  <span className="m-badge-2">Plant clinic on Saturdays</span>
                </span>
              </li>
              <li className="op__chip op__chip--peat">
                <span className="op__chip-in">
                  <span className="m-badge"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-13 14-13 0 9-5 13-14 13Z" /><path d="M5 19 13 11" /></svg>Peat-free since 2016</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div id="departments" className="op__second">
        <div className="op__head">
          <h2 className="m-text-3">Eight Houses Under One Glass Roof.</h2>
          <p className="m-text-6">Walk from the warm houseplant house to the tree yard without leaving the path. Every department is run by someone who grows what they sell.</p>
        </div>
        <ul className="op__panes" data-8b-items="" data-8b-fixed="8">
          <li className="op__pane op__pane--photo">
            <div className="op__fill">
              <img alt="Potted houseplants with trailing and broad leaves on a wooden shelf" loading="lazy" src="https://images.unsplash.com/photo-1777882201052-a746eb59264d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aG91c2VwbGFudHMlMjBzaGVsZiUyMGxlYXZlc3xlbnwxfDF8fHwxNzkxNDc0NjQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" width="1200" height="1800" />
              <span className="m-badge op__label">Houseplant House</span>
            </div>
          </li>
          <li className="op__pane op__pane--mint">
            <div className="op__fill">
              <h3 className="m-text-4">Trees &amp; Hedging</h3>
              <p className="m-text-5">Bare-root from November, potted the rest of the year.</p>
            </div>
          </li>
          <li className="op__pane op__pane--photo">
            <div className="op__fill">
              <img alt="Long benches of potted flowering plants under a greenhouse roof" loading="lazy" src="https://images.unsplash.com/photo-1775681150219-b3d45dcd03f2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2FyZGVuJTIwY2VudHJlJTIwc2hvcCUyMGV4dGVyaW9yJTIwcGxhbnRzfGVufDF8MHx8fDE3OTE0NzQ3NTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" width="1200" height="800" />
              <span className="m-badge op__label">Bedding &amp; Perennials</span>
            </div>
          </li>
          <li className="op__pane op__pane--lime">
            <div className="op__fill">
              <h3 className="m-text-4">Plant Clinic</h3>
              <p className="m-text-5">Saturdays, ten till one. Free, and no hard sell.</p>
            </div>
          </li>
          <li className="op__pane op__pane--white">
            <div className="op__fill">
              <h3 className="m-text-4">Seeds &amp; Bulbs</h3>
              <p className="m-text-5">Loose bulbs sold by the scoop, seed by the packet.</p>
            </div>
          </li>
          <li className="op__pane op__pane--photo">
            <div className="op__fill">
              <img alt="Terracotta pots with handwritten plant labels on metal tables" loading="lazy" src="https://images.unsplash.com/photo-1785964165803-8440023bb38c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cG90dGVkJTIwc2hydWJzJTIwcGxhbnQlMjBudXJzZXJ5JTIwcm93c3xlbnwxfDF8fHwxNzkxNDc0Njc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" width="1200" height="1800" />
              <span className="m-badge op__label">Pots &amp; Planters</span>
            </div>
          </li>
          <li className="op__pane op__pane--mint">
            <div className="op__fill">
              <h3 className="m-text-4">Potting Shed Café</h3>
              <p className="m-text-5">Soup, cake and coffee among the ferns.</p>
            </div>
          </li>
          <li className="op__pane op__pane--photo">
            <div className="op__fill">
              <img alt="Garden tools hung neatly inside a shed with a green window frame" loading="lazy" src="https://images.unsplash.com/photo-1783401732310-209b7a6aae7a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2FyZGVuJTIwdG9vbHMlMjBnbG92ZXN8ZW58MXwxfHx8MTc5MTQ3NDY5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" width="1200" height="2133" />
              <span className="m-badge op__label">Tools &amp; Feed</span>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
