import type { CSSProperties } from 'react';

/** process: pinned horizontal track: an intro and four steps with a photo each (Survey, Pack, Carry, Unpack) and a progress rule (animation: scene:process-track) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process">
      <div className="pr-pin-room">
        <div className="pr__pin" data-8b-box="process-pin@section">
          <div className="pr__track" data-8b-items="" data-8b-fixed="4" data-8b-box="process-track@section">
            <div className="pr__intro">
              <h2 className="m-text-4">How a move goes</h2>
              <p className="pr__title m-text-3">Four steps, one crew</p>
              <p className="m-text">No call centre and no hand-offs: the person who walks through your home is on the van on the day.</p>
            </div>
            <article className="pr__step" data-8b-box="process-step">
              <p className="m-text-4">Step 1</p>
              <h3 className="pr__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Survey</h3>
              <div className="pr__photo">
                <img src="https://images.unsplash.com/photo-1714859100394-abfb1762485f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGVyc29uJTIwd3JpdGluZyUyMG5vdGVzJTIwY2xpcGJvYXJkJTIwaG9tZXxlbnwxfDF8fHwxNzkxNDQ0MDQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A hand holding a tablet during a walk-through of a home" width="800" height="1000" loading="lazy" />
              </div>
              <p className="m-text">We walk through your home in person or on a video call, list what moves and agree a fixed price the same day.</p>
            </article>
            <article className="pr__step" data-8b-box="process-step">
              <p className="m-text-4">Step 2</p>
              <h3 className="pr__word m-text-3" style={{ '--len': "4" } as CSSProperties}>Pack</h3>
              <div className="pr__photo">
                <img src="https://images.unsplash.com/photo-1674065959348-185784d91d7e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cGFja2luZyUyMHRhcGUlMjBib3glMjBoYW5kc3xlbnwxfDB8fHwxNzkxNDQzODA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Hands sealing a cardboard box on a table" width="800" height="1000" loading="lazy" />
              </div>
              <p className="m-text">Boxes, paper and wardrobe cartons arrive a week ahead. Or we pack everything the day before, kitchen first.</p>
            </article>
            <article className="pr__step" data-8b-box="process-step">
              <p className="m-text-4">Step 3</p>
              <h3 className="pr__word m-text-3" style={{ '--len': "5" } as CSSProperties}>Carry</h3>
              <div className="pr__photo">
                <img src="https://images.unsplash.com/photo-1763479168264-3c439e27bb45?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dHdvJTIwbWVuJTIwY2FycnlpbmclMjBzb2ZhfGVufDF8MHx8fDE3OTE0NDM4MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A man leaning into a cart stacked with large wrapped loads, in black and white" width="800" height="1000" loading="lazy" />
              </div>
              <p className="m-text">Floors protected, banisters guarded, the van parked on a suspension we arranged with the council.</p>
            </article>
            <article className="pr__step" data-8b-box="process-step">
              <p className="m-text-4">Step 4</p>
              <h3 className="pr__word m-text-3" style={{ '--len': "6" } as CSSProperties}>Unpack</h3>
              <div className="pr__photo">
                <img src="https://images.unsplash.com/photo-1786396798391-8c3f330cf3a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dW5wYWNraW5nJTIwYm94ZXMlMjBuZXclMjBhcGFydG1lbnR8ZW58MXwxfHx8MTc5MTQ0MzgxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A woman laughing on the floor among opened moving boxes" width="800" height="1000" loading="lazy" />
              </div>
              <p className="m-text">Beds built, boxes in the right rooms, empties taken away. We leave when the kettle is on.</p>
            </article>
          </div>
          <div className="pr__progress" aria-hidden="true">
            <span className="pr__progress-bar" />
          </div>
        </div>
        <div className="pr-pin-room-space" aria-hidden="true" hidden />
      </div>
    </section>
  );
}
