import type { CSSProperties } from 'react';

/** opening: two screens: a beach photo with a ray burst, headline and buttons, then a figure caption and a short panel about the yard (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__stage">
        <div className="op__frame">
          <div className="op__intro">
            <div className="op__shift">
              <div className="op__breath">
                <img className="op__photo" src="https://images.unsplash.com/photo-1517347986916-cb57cc03d8e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aG9yc2UlMjByaWRlcnMlMjBkdW5lc3xlbnwxfDB8fHwxNzkxNTUyNzE5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A lone rider canters along the foot of a high dune at low tide" width="1600" height="1063" fetchPriority="high" />
              </div>
            </div>
          </div>
          <div className="op__shade" />
        </div>
        {" "}
        <svg className="op__rays" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
          {" "}
          <g className="op__burst">
            {" "}
            <line style={{ '--i': "0" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 0 91 0 -100)" />
            {" "}
            <line style={{ '--i': "1" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -9.74 86.45 11.2 -99.37)" />
            {" "}
            <line style={{ '--i': "2" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -20.25 88.72 22.25 -97.49)" />
            {" "}
            <line style={{ '--i': "3" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -28.74 82.12 33.03 -94.39)" />
            {" "}
            <line style={{ '--i': "4" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -39.49 81.99 43.39 -90.1)" />
            {" "}
            <line style={{ '--i': "5" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -46.28 73.66 53.2 -84.67)" />
            {" "}
            <line style={{ '--i': "6" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -56.74 71.14 62.35 -78.18)" />
            {" "}
            <line style={{ '--i': "7" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -61.52 61.52 70.71 -70.71)" />
            {" "}
            <line style={{ '--i': "8" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -71.14 56.74 78.18 -62.35)" />
            {" "}
            <line style={{ '--i': "9" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -73.66 46.28 84.67 -53.2)" />
            {" "}
            <line style={{ '--i': "10" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -81.99 39.49 90.1 -43.39)" />
            {" "}
            <line style={{ '--i': "11" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -82.12 28.74 94.39 -33.03)" />
            {" "}
            <line style={{ '--i': "12" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -88.72 20.25 97.49 -22.25)" />
            {" "}
            <line style={{ '--i': "13" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -86.45 9.74 99.37 -11.2)" />
            {" "}
            <line style={{ '--i': "14" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 91 0.01 9 0)" />
            {" "}
            <line style={{ '--i': "15" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 86.45 9.74 12.92 1.46)" />
            {" "}
            <line style={{ '--i': "16" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 88.72 20.25 8.77 2)" />
            {" "}
            <line style={{ '--i': "17" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 82.12 28.74 12.27 4.29)" />
            {" "}
            <line style={{ '--i': "18" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 81.99 39.49 8.11 3.9)" />
            {" "}
            <line style={{ '--i': "19" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 73.66 46.28 11.01 6.92)" />
            {" "}
            <line style={{ '--i': "20" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 71.14 56.74 7.04 5.61)" />
            {" "}
            <line style={{ '--i': "21" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 61.52 61.52 9.19 9.19)" />
            {" "}
            <line style={{ '--i': "22" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 56.74 71.14 5.61 7.04)" />
            {" "}
            <line style={{ '--i': "23" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 46.28 73.66 6.92 11.01)" />
            {" "}
            <line style={{ '--i': "24" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 39.49 81.99 3.9 8.11)" />
            {" "}
            <line style={{ '--i': "25" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 28.74 82.12 4.29 12.27)" />
            {" "}
            <line style={{ '--i': "26" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 20.25 88.72 2 8.77)" />
            {" "}
            <line style={{ '--i': "27" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 9.74 86.45 1.46 12.92)" />
            {" "}
            <line style={{ '--i': "28" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 0 91 0 9)" />
            {" "}
            <line style={{ '--i': "29" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -9.74 86.45 -1.46 12.92)" />
            {" "}
            <line style={{ '--i': "30" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -20.25 88.72 -2 8.77)" />
            {" "}
            <line style={{ '--i': "31" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -28.74 82.12 -4.29 12.27)" />
            {" "}
            <line style={{ '--i': "32" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -39.49 81.99 -3.9 8.11)" />
            {" "}
            <line style={{ '--i': "33" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -46.28 73.66 -6.92 11.01)" />
            {" "}
            <line style={{ '--i': "34" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -56.74 71.14 -5.61 7.04)" />
            {" "}
            <line style={{ '--i': "35" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -61.52 61.52 -9.19 9.19)" />
            {" "}
            <line style={{ '--i': "36" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -71.14 56.74 -7.04 5.61)" />
            {" "}
            <line style={{ '--i': "37" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -73.66 46.28 -11.01 6.92)" />
            {" "}
            <line style={{ '--i': "38" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -81.99 39.49 -8.11 3.9)" />
            {" "}
            <line style={{ '--i': "39" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -82.12 28.74 -12.27 4.29)" />
            {" "}
            <line style={{ '--i': "40" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -88.72 20.25 -8.77 2)" />
            {" "}
            <line style={{ '--i': "41" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -86.45 9.74 -12.92 1.46)" />
            {" "}
            <line style={{ '--i': "42" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 -91 0.01 -9 0)" />
            {" "}
            <line style={{ '--i': "43" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 86.45 9.74 -99.37 -11.2)" />
            {" "}
            <line style={{ '--i': "44" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 88.72 20.25 -97.49 -22.25)" />
            {" "}
            <line style={{ '--i': "45" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 82.12 28.74 -94.39 -33.03)" />
            {" "}
            <line style={{ '--i': "46" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 81.99 39.49 -90.1 -43.39)" />
            {" "}
            <line style={{ '--i': "47" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 73.66 46.28 -84.67 -53.2)" />
            {" "}
            <line style={{ '--i': "48" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 71.14 56.74 -78.18 -62.35)" />
            {" "}
            <line style={{ '--i': "49" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 61.52 61.52 -70.71 -70.71)" />
            {" "}
            <line style={{ '--i': "50" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 56.74 71.14 -62.35 -78.18)" />
            {" "}
            <line style={{ '--i': "51" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 46.28 73.66 -53.2 -84.67)" />
            {" "}
            <line style={{ '--i': "52" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 39.49 81.99 -43.39 -90.1)" />
            {" "}
            <line style={{ '--i': "53" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 28.74 82.12 -33.03 -94.39)" />
            {" "}
            <line style={{ '--i': "54" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 20.25 88.72 -22.25 -97.49)" />
            {" "}
            <line style={{ '--i': "55" } as CSSProperties} x1="0" y1="0" x2="0" y2="1" transform="matrix(1 0 9.74 86.45 -11.2 -99.37)" />
            {" "}
          </g>
          {" "}
          <line className="op__rule" x1="0" y1="0" x2="0" y2="1" />
          {" "}
        </svg>
      </div>
      <div className="op__screen op__screen--first">
        <h1 className="m-text-2 op__title" id="opening-title"><span className="op__line">Ride Where</span> <span className="op__line">the Land</span> <span className="op__line">Runs Out</span></h1>
        <div className="op__card">
          <p className="m-text-4 op__lede">A riding school and livery yard on the north Norfolk dunes, with four miles of open beach at low tide.</p>
          <div className="op__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a lesson</span>
              <span className="m-btn__disc" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
            </a>
            {" "}
            <a className="m-btn-2" href="#rides">
              <span className="m-btn-2__label">Beach rides</span>
            </a>
          </div>
        </div>
      </div>
      <div className="op__screen op__screen--second">
        <p className="m-text-5 op__fig">Fig. A — Thornham Dunes at low water</p>
        <div className="op__panel">
          <h2 className="m-text-3">A Yard Behind the Dunes</h2>
          <p className="m-text-4">Marram began in 1987 as eight stables and a tack room behind the sea wall. It is still a working yard: forty-two horses, ten instructors, an indoor school and a gate that opens straight onto the marsh.</p>
          <p className="m-text">We teach the way the coast teaches. A rider who has felt sand, shingle and turf change under a horse sits deeper on every surface after that.</p>
          {" "}
          <a className="m-link" href="#herd">Meet the herd</a>
        </div>
      </div>
    </section>
  );
}
