import type { CSSProperties } from 'react';

/** crew: red section with a heading, a collage of four tilted photos with two bands, a statement, a paragraph, a button and a hiring card (animation: scene:crew-unpack) */
export default function Crew() {
  return (
    <section id="crew" data-8b-section="crew">
      <h2 className="cw__title m-text-3"><span>Same faces</span> <span>both ends</span></h2>
      <div className="cw__collage" data-8b-items="" data-8b-fixed="4">
        <figure className="cw__photo cw__photo--1" style={{ '--crew-figure-cw-photo-rotate-from': "-7deg", '--crew-figure-cw-photo-rotate-to': "-3deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1657049199023-87fb439d47c5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dHdvJTIwbWVuJTIwY2FycnlpbmclMjBzb2ZhfGVufDF8MHx8fDE3OTE0NDM4MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="Three movers easing a large wrapped piece of furniture across a wooden floor" width="1200" height="800" loading="lazy" />
        </figure>
        <figure className="cw__photo cw__photo--2" style={{ '--crew-figure-cw-photo-rotate-from': "5deg", '--crew-figure-cw-photo-rotate-to': "4deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1769972557854-7eae6f95585b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dHdvJTIwbWVuJTIwY2FycnlpbmclMjBzb2ZhfGVufDF8MHx8fDE3OTE0NDM4MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A man carrying a mattress on his head along a hedge-lined pavement" width="800" height="1200" loading="lazy" />
        </figure>
        <figure className="cw__photo cw__photo--3" style={{ '--crew-figure-cw-photo-rotate-from': "-2deg", '--crew-figure-cw-photo-rotate-to': "2deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1592299962667-14e146bc4c29?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d3JhcHBpbmclMjBmdXJuaXR1cmUlMjBibGFua2V0fGVufDF8MXx8fDE3OTE0NDM4MTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="A chair leg wrapped in grey padding and tied with orange tape" width="800" height="1000" loading="lazy" />
        </figure>
        <figure className="cw__photo cw__photo--4" style={{ '--crew-figure-cw-photo-rotate-from': "9deg", '--crew-figure-cw-photo-rotate-to': "-4deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1682973441491-6b41b7af1c6f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dHdvJTIwbWVuJTIwY2FycnlpbmclMjBzb2ZhfGVufDF8MHx8fDE3OTE0NDM4MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" alt="A mover dragging a rolled rug through an emptied sitting room, in black and white" width="1200" height="800" loading="lazy" />
        </figure>
        {" "}
        <span className="m-band cw__band cw__band--1">This way up</span>
        {" "}
        <span className="m-band cw__band cw__band--2">Handle with care</span>
      </div>
      <div className="cw__text">
        <p className="m-text-2">Fourteen of us, all employed, all trained on Edinburgh stairs.</p>
        <p className="m-text">Nobody on a Here/There van is a day hire. The crew that packs your kitchen is the crew that carries it and the crew that puts the plates back in the cupboard. We pay the real living wage, and most of us have been here longer than our vans.</p>
        {" "}
        <a className="m-btn-2" href="#contact">
          <span className="m-btn-2__label">Join the crew</span>
        </a>
        {" "}
        <div className="cw__card m-surface">
          <p className="m-text-4">Hiring for spring</p>
          <p className="m-text">Strong back, good manners, a driving licence helps.</p>
        </div>
      </div>
    </section>
  );
}
