/** opening: two screens: soot screen with the headline, intro, Book a sweep button, phone link, rating line and two photos, then a white screen with a statement, four credential chips, a note and a stove photo (animation: scene:draw) */
export default function Opening() {
  return (
    <section id="opening" className="opening" data-8b-section="opening">
      <div className="opening__flue" aria-hidden="true">
        <div className="opening__soot" />
      </div>
      <div className="opening__top">
        <div className="opening__haze" aria-hidden="true">
          <span className="opening__haze-a" />
          <span className="opening__haze-b" />
        </div>
        <div className="wrap opening__head">
          <div className="opening__copy">
            <h1 className="m-text-2 opening__title"><span className="opening__line">We clear the flue</span> <span className="opening__line">so your fire can <em className="opening__accent">draw</em></span> <span className="opening__line">and you can <em className="opening__accent">breathe.</em></span></h1>
          </div>
          <div className="opening__aside">
            <div className="opening__aside-in">
              <p className="m-text opening__lead">Smoke in the room, a tar smell on damp days, a fire that sulks? Our certified sweeps brush, vacuum and camera-check your chimney from hearth to cap in about an hour, and leave the rug as they found it.</p>
              <div className="opening__actions">
                <a className="m-btn" href="#contact">
                  <span className="m-btn__label">Book a sweep</span>
                </a>
                {" "}
                <a data-8b-placeholder="phone" className="m-link opening__call" href="tel:+18450000000">(845) 000-0000</a>
              </div>
              <p className="m-text-5 opening__rating"><span className="opening__stars" aria-hidden="true"><svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 .8l1.9 3.9 4.3.6-3.1 3 .7 4.3L7 10.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" /></svg><svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 .8l1.9 3.9 4.3.6-3.1 3 .7 4.3L7 10.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" /></svg><svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 .8l1.9 3.9 4.3.6-3.1 3 .7 4.3L7 10.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" /></svg><svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 .8l1.9 3.9 4.3.6-3.1 3 .7 4.3L7 10.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" /></svg><svg viewBox="0 0 14 14" fill="currentColor"><path d="M7 .8l1.9 3.9 4.3.6-3.1 3 .7 4.3L7 10.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z" /></svg></span><strong>4.9</strong> <span>from 410 reviews across the valley</span></p>
            </div>
          </div>
        </div>
        <div className="wrap opening__photos">
          <figure className="m-frame opening__ph opening__ph--wide">
            <img srcSet="https://images.unsplash.com/photo-1590675206535-a38f105f536d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cm9vZnRvcHMlMjBjaGltbmV5cyUyMGR1c2t8ZW58MXwwfHx8MTc5MTQ3NDU4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60 490w, https://images.unsplash.com/photo-1590675206535-a38f105f536d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cm9vZnRvcHMlMjBjaGltbmV5cyUyMGR1c2t8ZW58MXwwfHx8MTc5MTQ3NDU4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60 780w" sizes="(max-width: 767px) 163px, 61vw" src="https://images.unsplash.com/photo-1590675206535-a38f105f536d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cm9vZnRvcHMlMjBjaGltbmV5cyUyMGR1c2t8ZW58MXwwfHx8MTc5MTQ3NDU4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" alt="Chimney stacks in silhouette along a row of rooftops under a dusk sky" width="4608" height="3456" fetchPriority="high" />
          </figure>
          <figure className="m-frame opening__ph opening__ph--narrow" data-8b-box="opening-narrow@section">
            <img srcSet="https://images.unsplash.com/photo-1594560225349-7d4541d32e87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hpbW5leSUyMHN3ZWVwfGVufDF8MHx8fDE3OTE0NzQ1NzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60 460w, https://images.unsplash.com/photo-1594560225349-7d4541d32e87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hpbW5leSUyMHN3ZWVwfGVufDF8MHx8fDE3OTE0NzQ1NzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=730&amp;q=60 730w" sizes="(max-width: 767px) 153px, 57vw" src="https://images.unsplash.com/photo-1594560225349-7d4541d32e87?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hpbW5leSUyMHN3ZWVwfGVufDF8MHx8fDE3OTE0NzQ1NzJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=730&amp;q=60" alt="A sweep on a tiled roof feeding a coil of rods into a steel chimney" width="5035" height="4000" />
          </figure>
        </div>
      </div>
      <div className="opening__second">
        <div className="wrap opening__about">
          <p className="m-text-7 opening__statement" data-8b-motion="rise" data-8b-enter="90%">Updraft is six certified sweeps <span className="m-text-7__soft">working the Hudson Valley since 2009. Each year we keep about 2,300 chimneys drawing clean,</span> from farmhouse hearths to brand-new stove inserts.</p>
          <ul className="opening__chips" data-8b-items="" data-8b-motion="rise" data-8b-enter="90%">
            <li className="m-badge">CSIA-certified sweeps</li>
            <li className="m-badge">NFPA 211 inspections</li>
            <li className="m-badge">Insured to $2M</li>
            <li className="m-badge">Drop cloths and HEPA vacuums</li>
          </ul>
          <figure className="m-frame opening__stove" data-8b-motion="veil" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1605357625516-575fec3e086b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29vZCUyMGJ1cm5pbmclMjBzdG92ZXxlbnwxfDB8fHwxNzkxNDc0NTc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=780&amp;q=60" alt="A black wood burner glowing in a brick recess beside stacked logs" width="4032" height="3024" loading="lazy" />
          </figure>
          <p className="m-text opening__note" data-8b-motion="rise" data-8b-enter="90%">We sweep wood, pellet, oil and gas flues, service the stoves that feed them, and fix what we find: liners, crowns, caps and flashing. One visit, one written report, no upselling at the door.</p>
        </div>
      </div>
    </section>
  );
}
