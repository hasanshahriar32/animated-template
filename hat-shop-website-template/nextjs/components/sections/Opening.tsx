import type { CSSProperties } from 'react';

/** opening: two screens: a woven headline with a round button and a note over five columns of portraits, then a rounded photo panel with a statement and a link (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-screen op-screen--1">
        <div className="op-head">
          <div className="op-head__box">
            <h1 className="m-weave op-title">
              <span className="m-weave__line"><span className="m-weave__big">every hat</span> <span className="m-weave__small">we block, steam and sew</span></span>
              {" "}
              <span className="m-weave__line"><span className="m-weave__small">in Bilbao’s old town</span> <span className="m-weave__big">fits one</span></span>
              {" "}
              <span className="m-weave__line"><span className="m-weave__big">head</span> <span className="m-weave__small">— yours.</span></span>
            </h1>
            {" "}
            <a className="m-btn-3 op-cta" href="#contact">
              <span className="m-btn-3__label">Try one on</span>
            </a>
            {" "}
            <p className="m-note op-note">
              <span className="m-note__text">forty minutes, one paper card</span>
              <svg className="m-note__arrow" viewBox="0 0 160 80" aria-hidden="true">
                <path d="M4 70 C 52 76, 112 62, 150 16 M 135 16 L 151 13 L 153 30" />
              </svg>
            </p>
          </div>
        </div>
        <div className="op-cols" data-8b-items="" data-8b-fixed="5">
          <div className="op-col" style={{ '--opening-div-op-col-translate-to': "-8vw", '--opening-div-op-col-translate-to-2': "-240px", '--opening-div-op-col-translate-to-m': "-18.182%", '--opening-div-op-col-translate-to-2-m': "-132px" } as CSSProperties}>
            <div className="op-col__in">
              <figure className="m-card op-card">
                <img src="https://images.unsplash.com/photo-1775871666334-a5e377de0802?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZmVkb3JhJTIwaGF0JTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTczNTY2N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="Woman in a red trench coat and a black wide-brim fedora against a red wall" width="1600" height="2184" />
              </figure>
            </div>
          </div>
          <div className="op-col" style={{ '--opening-div-op-col-translate-to': "-4vw", '--opening-div-op-col-translate-to-2': "-130px", '--opening-div-op-col-translate-to-m': "-9.091%", '--opening-div-op-col-translate-to-2-m': "-71.5px" } as CSSProperties}>
            <div className="op-col__in">
              <figure className="m-card op-card">
                <img src="https://images.unsplash.com/photo-1692746755378-c282c35f57ca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWFuJTIwaGF0JTIwY29sb3JlZCUyMGJhY2tkcm9wfGVufDF8MXx8fDE3OTE3MzU3MzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Man in a grey trilby and sunglasses against a blue backdrop" width="1600" height="2133" />
              </figure>
              <figure className="m-card-2 op-card op-card--short">
                <img src="https://images.unsplash.com/photo-1768489040547-cd9bb00589a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cmVkJTIwYmVyZXR8ZW58MXwxfHx8MTc5MTczNTgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="Two friends laughing against a yellow wall, one in a cobalt beret" width="1600" height="2195" />
              </figure>
            </div>
          </div>
          <div className="op-col" data-8b-box="opening-mid@section" style={{ '--opening-div-op-col-translate-to': "0px", '--opening-div-op-col-translate-to-2': "150px", '--opening-div-op-col-translate-to-m': "0px", '--opening-div-op-col-translate-to-2-m': "82.5px" } as CSSProperties}>
            <div className="op-col__in">
              <figure className="m-card-2 op-card">
                <img fetchPriority="high" src="https://images.unsplash.com/photo-1775681158653-c98bf2d9d825?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGZlZG9yYSUyMGhhdCUyMHN0dWRpbyUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE3MzU2Njd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="Man in a brown felt fedora tipping its brim against a teal backdrop" width="1600" height="2131" />
              </figure>
            </div>
          </div>
          <div className="op-col" style={{ '--opening-div-op-col-translate-to': "4vw", '--opening-div-op-col-translate-to-2': "-130px", '--opening-div-op-col-translate-to-m': "9.091%", '--opening-div-op-col-translate-to-2-m': "-71.5px" } as CSSProperties}>
            <div className="op-col__in">
              <figure className="m-card-2 op-card">
                <img src="https://images.unsplash.com/photo-1595051439155-2ad85bddedc0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGhhdCUyMHBvcnRyYWl0JTIwY29sb3JmdWwlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE3MzU2NjJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="Woman in profile under a white sun hat with a polka-dot band" width="1600" height="2397" />
              </figure>
              <figure className="m-card op-card op-card--short">
                <img src="https://images.unsplash.com/photo-1763906802584-d3bc86db259c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YmVyZXQlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNzM1Njc1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="Woman in a cream beret against a dark teal backdrop" width="1600" height="2400" />
              </figure>
            </div>
          </div>
          <div className="op-col" style={{ '--opening-div-op-col-translate-to': "8vw", '--opening-div-op-col-translate-to-2': "-240px", '--opening-div-op-col-translate-to-m': "18.182%", '--opening-div-op-col-translate-to-2-m': "-132px" } as CSSProperties}>
            <div className="op-col__in">
              <figure className="m-card-2 op-card">
                <img src="https://images.unsplash.com/photo-1788200037573-51aef71ca91f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3RyYXclMjBoYXQlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNzM1NjgwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Young woman holding the brim of a straw hat in soft light" width="1600" height="2400" />
              </figure>
            </div>
          </div>
        </div>
      </div>
      <div className="op-screen op-screen--2">
        <div className="op-panel" data-8b-box="opening-panel">
          <img className="op-panel__img" src="https://images.unsplash.com/photo-1752014364743-e80acc2c9b6e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29vZGVuJTIwaGF0JTIwYmxvY2t8ZW58MXwwfHx8MTc5MTczNTcxOHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A straw fedora with a tan ribbon resting on a wooden hat block" width="1600" height="1067" loading="lazy" />
          {" "}
          <div className="op-panel__copy">
            <h2 className="m-weave op-panel__title">
              <span className="m-weave__line"><span className="m-weave__small">your head is</span> <span className="m-weave__big">an oval,</span></span>
              {" "}
              <span className="m-weave__line"><span className="m-weave__big">not a size</span> <span className="m-weave__small">and we draw it once</span></span>
            </h2>
            <div className="op-panel__foot">
              <p className="m-text op-panel__text">A conformateur, a measuring crown of brass and wood made in Paris more than a century ago, presses the exact outline of your head onto a paper card. Every block we turn for you follows that card, and the card stays on file for your next hat.</p>
              {" "}
              <a className="m-link" href="#process">How a hat is made</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
