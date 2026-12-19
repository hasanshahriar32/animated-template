/** occasions: two overlapping photos beside a heading, a list of four occasions with lead times, a note and a button */
export default function Occasions() {
  return (
    <section id="occasions" data-8b-section="occasions">
      <div className="l-wrap oc-grid">
        <div className="oc-photos">
          <figure className="m-card oc-photo" data-8b-motion="rise" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1788506713070-664c8dbe6705?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGhhdCUyMGZhc2hpb24lMjBlZGl0b3JpYWx8ZW58MXwxfHx8MTc5MTczNTgwNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" alt="Woman in a white wide-brim hat and a green blazer against a red backdrop" width="1600" height="2400" loading="lazy" />
          </figure>
          <figure className="m-card-2 oc-photo oc-photo--2" data-8b-motion="rise" data-8b-enter="86%">
            <img src="https://images.unsplash.com/photo-1775417031588-7e67c0e0b9f8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGhhdCUyMGZhc2hpb24lMjBlZGl0b3JpYWx8ZW58MXwxfHx8MTc5MTczNTgwNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Woman in a small black hat with a net veil in evening light" width="1600" height="2400" loading="lazy" />
          </figure>
        </div>
        <div className="oc-copy">
          <h2 className="m-weave oc-title" data-8b-motion="weave" data-8b-enter="86%">
            <span className="m-weave__line"><span className="m-weave__small">made</span> <span className="m-weave__big">for the day</span></span>
            {" "}
            <span className="m-weave__line"><span className="m-weave__small">everyone will</span> <span className="m-weave__big">photograph</span></span>
          </h2>
          <dl className="oc-list">
            <div className="oc-item">
              <dt className="m-title">weddings</dt>
              <dd className="m-text">A headpiece or a wide brim cut from the colour of the outfit. Bring a swatch of the fabric.</dd>
              <dd className="m-text-3">eight weeks ahead</dd>
            </div>
            <div className="oc-item">
              <dt className="m-title">aste nagusia</dt>
              <dd className="m-text">Boaters and berets in the festival's colours for the big week in August.</dd>
              <dd className="m-text-3">a month ahead</dd>
            </div>
            <div className="oc-item">
              <dt className="m-title">christenings</dt>
              <dd className="m-text">Small felt pieces for the family, from one colour card, so the photographs agree.</dd>
              <dd className="m-text-3">five weeks ahead</dd>
            </div>
            <div className="oc-item">
              <dt className="m-title">the races</dt>
              <dd className="m-text">Wide brims for Lasarte and veiled pieces for an evening at the Arriaga.</dd>
              <dd className="m-text-3">six weeks ahead</dd>
            </div>
          </dl>
          <div className="oc-foot">
            <p className="m-note oc-note" data-8b-motion="scrawl" data-8b-enter="86%">
              <span className="m-note__text">the colour comes from your outfit</span>
              <svg className="m-note__arrow" viewBox="0 0 160 80" aria-hidden="true">
                <path d="M152 72 C 112 78, 42 68, 12 18 M 8 35 L 11 16 L 29 21" />
              </svg>
            </p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Ask about an occasion piece</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
