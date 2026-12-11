import type { CSSProperties } from 'react';

/** develop: white contact sheet on a black section, nine test frames dealt from a pile, a yellow square drawn round frame 07 and its note (animation: scene:develop) */
export default function Develop() {
  return (
    <section id="develop" data-8b-section="develop" aria-labelledby="develop-title">
      <div className="dv-pin">
        <div className="dv-stage">
          <div className="dv-copy">
            <h2 className="m-text-3" id="develop-title" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Nine test shoots this month</h2>
            <p className="m-text">Every new face gets a free half-day test with our photographer. This is the September sheet, one frame from each shoot.</p>
            <p className="m-text dv-note"><strong className="m-text-4">Frame 07</strong>Ines's first test: plain light, no make-up, one look. A Paris lookbook booked her from this frame three weeks later.</p>
          </div>
          <div className="dv-sheet" data-8b-items=":scope > figure" data-8b-fixed="9">
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "-9deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1780566759832-22f1eebad1bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8eW91bmclMjB3b21hbiUyMHBvcnRyYWl0JTIwcGxhaW4lMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTEzMjE4MTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="1600" height="2400" alt="A new face in a brown shirt sitting on a white studio floor" loading="lazy" />
              <figcaption className="m-text-4">01 · Hana</figcaption>
            </figure>
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "9deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1758613655335-4619180f4bd3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZmFzaGlvbiUyMGVkaXRvcmlhbCUyMGNhbXBhaWdufGVufDF8MHx8fDE3OTEzMjE4MjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" width="1600" height="900" alt="A photographer directing a model in a white studio" loading="lazy" />
              <figcaption className="m-text-4">02 · Ama</figcaption>
            </figure>
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "8deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1780566758601-8f2e657531ef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8eW91bmclMjB3b21hbiUyMHBvcnRyYWl0JTIwcGxhaW4lMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTEzMjE4MTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="1600" height="2400" alt="A new face crouching and holding a silver necklace" loading="lazy" />
              <figcaption className="m-text-4">03 · Hana</figcaption>
            </figure>
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "7deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1771926011257-833cdebd429a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bW9kZWwlMjBwb3J0cmFpdCUyMG9yYW5nZSUyMGJhY2tkcm9wfGVufDF8MXx8fDE3OTEzMjE3OTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" width="1600" height="2133" alt="A young man in a black t-shirt against a red backdrop" loading="lazy" />
              <figcaption className="m-text-4">04 · Luc</figcaption>
            </figure>
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "6deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1758613653947-cfce6ae77b72?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZmFzaGlvbiUyMGVkaXRvcmlhbCUyMGNhbXBhaWdufGVufDF8MHx8fDE3OTEzMjE4MjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" width="1600" height="900" alt="A make-up artist preparing a model in the studio" loading="lazy" />
              <figcaption className="m-text-4">05 · Ama</figcaption>
            </figure>
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "5deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1584464001688-4de9c48ca54b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c2VhbXN0cmVzcyUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMTA2MDd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" width="1600" height="2397" alt="Black and white portrait of a young woman in a white shirt" loading="lazy" />
              <figcaption className="m-text-4">06 · Ines</figcaption>
            </figure>
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "4deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1584464441663-3d23cb39b041?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y29udGFjdCUyMHNoZWV0JTIwcG9ydHJhaXQlMjBtb2RlbHxlbnwxfDF8fHwxNzkxMzIxNzk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" width="1600" height="2397" alt="Black and white close portrait of Ines with her hair loose" loading="lazy" />
              <figcaption className="m-text-4">07 · Ines</figcaption>
              <svg className="dv-mark" viewBox="0 0 108 108" aria-hidden="true">
                <rect x="4" y="4" width="100" height="100" rx="5" pathLength="1" />
              </svg>
            </figure>
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "3deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1713442861325-8ac2038d3cb5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29udGFjdCUyMHNoZWV0JTIwcG9ydHJhaXQlMjBtb2RlbHxlbnwxfDF8fHwxNzkxMzIxNzk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" width="1600" height="2400" alt="A young woman in a black top against a dark backdrop" loading="lazy" />
              <figcaption className="m-text-4">08 · Vera</figcaption>
            </figure>
            <figure className="dv-frame" style={{ '--develop-figure-dv-frame-rotate-from': "2deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1758613654806-fa787b741bba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBjYW1wYWlnbnxlbnwxfDB8fHwxNzkxMzIxODIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" width="1600" height="900" alt="A model posing between studio lights and a camera" loading="lazy" />
              <figcaption className="m-text-4">09 · Ama</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
