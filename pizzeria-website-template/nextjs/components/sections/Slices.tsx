/** slices: a photo of trays and a price list for the slice window */
export default function Slices() {
  return (
    <section id="slices" data-8b-section="slices" aria-labelledby="slices-title">
      <div className="m-wave" aria-hidden="true" data-8b-motion="swell">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      {" "}
      <span className="slices__ring m-ring" aria-hidden="true" data-8b-motion="float" />
      {" "}
      <span className="slices__ring m-ring" aria-hidden="true" data-8b-motion="float" />
      {" "}
      <div className="slices__photo m-pill" data-8b-motion="tilt">
        <img src="https://images.unsplash.com/photo-1638981367648-d4909c40ab16?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGl6emElMjBkb3VnaCUyMGhhbmRzfGVufDF8MXx8fDE3OTE0NDA4MDd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Trays of pizza by the slice lined up on the counter" width="900" height="1350" loading="lazy" />
      </div>
      <div className="slices__text">
        <h2 className="m-text-2" id="slices-title" data-8b-motion="lift" data-8b-enter="82%" data-8b-items=":scope > .m-lift">The <span className="m-lift">little</span> slice window</h2>
        <p className="m-text">No table? No problem. The hatch on Example Street opens at eleven and closes when the last tray is gone. Slices are cut big, folded in paper, eaten on the kerb.</p>
        <dl className="slices__menu" data-8b-items=":scope > div">
          <div className="slices__row">
            <dt className="m-text-4">Margherita</dt>
            <dd className="m-badge">£3.50</dd>
          </div>
          <div className="slices__row">
            <dt className="m-text-4">Pepperoni &amp; hot honey</dt>
            <dd className="m-badge">£4</dd>
          </div>
          <div className="slices__row">
            <dt className="m-text-4">Potato &amp; rosemary</dt>
            <dd className="m-badge">£3.50</dd>
          </div>
          <div className="slices__row">
            <dt className="m-text-4">Mushroom &amp; garlic cream</dt>
            <dd className="m-badge">£4</dd>
          </div>
          <div className="slices__row">
            <dt className="m-text-4">Slice of the day, ask at the hatch</dt>
            <dd className="m-badge">£4</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
