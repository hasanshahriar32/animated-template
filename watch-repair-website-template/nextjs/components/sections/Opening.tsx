import type { CSSProperties } from 'react';

/** opening: two screens: a giant split wordmark over a turning movement photo, a head watchmaker card with open slots and a price, an intro and a rating; then a statement beside a round photo window (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" data-8b-box="opening">
      <div className="opening__ground" aria-hidden="true">
        <div className="opening__aperture">
          <div className="opening__turn">
            <img src="https://images.unsplash.com/photo-1712890933285-7a4371686947?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d2F0Y2glMjBtb3ZlbWVudHxlbnwxfDB8fHwxNzkxNDcxMTE4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="1600" height="1200" fetchPriority="high" />
          </div>
          <div className="opening__veil" />
        </div>
      </div>
      <div className="opening__first l-wrap l-grid">
        <h1 className="opening__mark" aria-label="Mainspring">
          <span className="opening__line opening__line--1 m-text-2" style={{ '--len': "4" } as CSSProperties}>
            <span className="opening__in">Main</span>
          </span>
          <span className="opening__line opening__line--2 m-text-2" style={{ '--len': "6" } as CSSProperties}>
            <span className="opening__in">spring</span>
          </span>
        </h1>
        <p className="opening__since m-text-7">
          <span>Watch repair, Edinburgh — since 1987</span>
        </p>
        <div className="opening__hold">
          <article className="opening__card m-surface">
            <figure className="opening__photo">
              <img src="https://images.unsplash.com/photo-1772442125267-7640b4b5f2fe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjBqZXdlbGVyJTIwd29ya2JlbmNofGVufDF8MXx8fDE3OTE0NzEyMDh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Ines Calder at her bench, fitting a part under a desk lamp" width="1200" height="1600" />
              {" "}
              <figcaption className="opening__slots m-text-6">
                <span className="opening__ticks" aria-hidden="true" style={{ '--open': "3", '--total': "8" } as CSSProperties} />
                <span><data className="m-tone-2" value="3" data-of="8">3 of 8</data> slots open <span className="m-tone">this week</span></span>
              </figcaption>
            </figure>
            <div className="opening__who">
              <p className="m-text-5">Ines Calder</p>
              <p className="m-text-6 m-tone">Head watchmaker</p>
            </div>
            {" "}
            <a className="opening__price m-text-6" href="#services">
              <span><span className="m-tone">Full service from</span> £240</span>
              <span aria-hidden="true">↗</span>
            </a>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a bench slot</span>
              <span className="m-btn__icon" aria-hidden="true">→</span>
            </a>
          </article>
        </div>
        <div className="opening__lower">
          <p className="opening__intro m-text-7"><span>We service, repair and restore watches by hand.</span> <span className="m-tone">One bench, three watchmakers, no counter staff. The person who quotes your watch is the one who opens it, times it and hands it back.</span></p>
          <div className="opening__proof">
            <p className="m-text-6"><span className="opening__stars" aria-hidden="true">★★★★★</span> <span>4.9</span><span className="m-tone"> / 5 from 640 reviews</span></p>
            <p className="m-text-6 m-tone">3,100 watches back on wrists</p>
          </div>
        </div>
      </div>
      <div className="opening__second l-wrap l-grid">
        <p className="opening__statement m-text-4" data-8b-motion="lightWords" data-8b-split="words"><span>Most watches don’t die. They stop.</span> <span className="m-tone">A dry pivot, a tired mainspring, a crystal full of sea air. We find the reason, fix that, and hand back the watch you remember — its scratches, patina and story included.</span></p>
        <div className="opening__lens" aria-hidden="true" data-8b-box="opening-lens@section" />
        <p className="opening__more m-text">
          <a className="m-link" href="#steps">What a full service involves</a>
        </p>
      </div>
    </section>
  );
}
