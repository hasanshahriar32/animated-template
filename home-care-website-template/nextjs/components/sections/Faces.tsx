import type { CSSProperties } from 'react';

/** same-faces: two regular carers: a crowd of grey tiles thins out until two remain and grow into the portraits (demo: Aileen and Tomasz) (animation: scene:faces) */
export default function Faces() {
  return (
    <section id="faces" data-8b-section="same-faces">
      <div className="faces-stage wrap" data-8b-box="faces-stage@section">
        <div className="faces-copy">
          <h2 className="m-text-3" data-8b-motion="hush" style={{ '--hush-color-1-from': "35", '--hush-color-2-from': "35", '--hush-color-3-from': "35", '--hush-color-1-to': "104", '--hush-color-2-to': "104", '--hush-color-3-to': "104" } as CSSProperties}>The same faces. <span className="m-hush">Every visit.</span></h2>
          <p className="m-text">Most agencies send whoever is free that morning. We build a team of two or three carers around each person, introduce them over a cup of tea, and keep them.</p>
          <p className="faces-note m-text-4">If one of them is away, you’ll know who is coming, by name, the day before.</p>
        </div>
        <div className="faces-pair" data-8b-items="">
          <figure className="faces-person">
            <div className="m-frame">
              <img src="https://images.unsplash.com/photo-1790574318938-001d8f13d738?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNhcmVnaXZlciUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNDcxMjA5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Portrait of Aileen, a Linnet carer, laughing" width="1200" height="2133" loading="lazy" />
            </div>
            <figcaption>
              <strong className="m-text-5">Aileen</strong>
              <span className="m-text-4">Weekday mornings, with Linnet since 2017</span>
            </figcaption>
          </figure>
          <figure className="faces-person">
            <div className="m-frame">
              <img src="https://images.unsplash.com/photo-1600603406200-5b2a104684ac?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFuJTIwcG9ydHJhaXQlMjBzbWlsaW5nJTIwbmF0dXJhbCUyMGxpZ2h0fGVufDF8MXx8fDE3OTE0NzEyNDd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Portrait of Tomasz, a Linnet carer, smiling" width="1200" height="1800" loading="lazy" />
            </div>
            <figcaption>
              <strong className="m-text-5">Tomasz</strong>
              <span className="m-text-4">Evenings and weekends, since 2020</span>
            </figcaption>
          </figure>
          <div className="faces-crowd" aria-hidden="true">
            <span className="faces-tile" data-8b-copies="55" />
          </div>
        </div>
      </div>
    </section>
  );
}
