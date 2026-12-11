import type { CSSProperties } from 'react';

/** returns: a crate photo beside a panel about returnable crates, with a grid of dots that fills as it scrolls */
export default function Returns() {
  return (
    <section id="returns" data-8b-section="returns" aria-labelledby="returns-title">
      <figure className="rt-photo">
        <img src="https://images.unsplash.com/photo-1598147437026-897ee3a7d6e3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29vZGVuJTIwY3JhdGVzJTIwc3RhY2tlZCUyMGZhcm18ZW58MXwwfHx8MTc5MTQxMDc3N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1080&amp;q=60" alt="Wooden crates stacked in a yard beside green plants" width="1600" height="1067" loading="lazy" />
      </figure>
      <div className="rt-panel m-surface-2">
        <div className="m-phase rt-dots" data-8b-motion="phase" data-8b-items=":scope > i" aria-hidden="true">
          <i style={{ '--p': "1" } as CSSProperties} />
          <i style={{ '--p': ".93" } as CSSProperties} />
          <i style={{ '--p': ".8" } as CSSProperties} />
          <i style={{ '--p': ".66" } as CSSProperties} />
          <i style={{ '--p': ".52" } as CSSProperties} />
          <i style={{ '--p': ".38" } as CSSProperties} />
          <i style={{ '--p': ".24" } as CSSProperties} />
          <i style={{ '--p': ".12" } as CSSProperties} />
          <i style={{ '--p': "1" } as CSSProperties} />
          <i style={{ '--p': ".93" } as CSSProperties} />
          <i style={{ '--p': ".8" } as CSSProperties} />
          <i style={{ '--p': ".66" } as CSSProperties} />
          <i style={{ '--p': ".52" } as CSSProperties} />
          <i style={{ '--p': ".38" } as CSSProperties} />
          <i style={{ '--p': ".24" } as CSSProperties} />
          <i style={{ '--p': ".12" } as CSSProperties} />
          <i style={{ '--p': "1" } as CSSProperties} />
          <i style={{ '--p': ".93" } as CSSProperties} />
          <i style={{ '--p': ".8" } as CSSProperties} />
          <i style={{ '--p': ".66" } as CSSProperties} />
          <i style={{ '--p': ".52" } as CSSProperties} />
          <i style={{ '--p': ".38" } as CSSProperties} />
          <i style={{ '--p': ".24" } as CSSProperties} />
          <i style={{ '--p': ".12" } as CSSProperties} />
        </div>
        <h2 className="m-text-3" id="returns-title" data-8b-motion="rows" data-8b-split="lines" data-8b-enter="86%">The box comes back.</h2>
        <p className="m-text rt-copy">Leave last week's crate on the step and the driver takes it home. We wash it, stack it and send it out again; a crate does about forty trips before it is mended or chipped for mulch.</p>
        <div>
          <a className="m-link" href="#faq">How returns work</a>
        </div>
      </div>
    </section>
  );
}
