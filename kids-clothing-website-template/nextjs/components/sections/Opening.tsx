import type { CSSProperties } from 'react';

/** opening: two screens: a band with a lead line, the giant name and a Shop the drop button over a parade of children, then a red panel with a heap of photos and facts that tumble in (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-first">
        <div className="op-band">
          <div className="op-band__cell op-band__lead">
            <p className="m-text op-lead">Playwear for ages one to ten, doubled at the knee and cut to be handed down.</p>
          </div>
          <div className="op-band__cell op-band__mark">
            <div className="op-mark">
              <h1 id="opening-title" className="m-text-2 op-title" style={{ '--len': "6" } as CSSProperties}>Tumbli</h1>
            </div>
          </div>
          <div className="op-band__cell op-band__act">
            <a className="m-btn" href="#drop">
              <span className="m-btn__label">Shop the drop</span>
              <span className="m-btn__chip" aria-hidden="true">
                <svg viewBox="0 0 16 16" width="16" height="16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
            </a>
            {" "}
            <a className="m-link" href="#visit">Visit us in Brighton</a>
          </div>
        </div>
        <div className="op-parade">
          <ul className="op-parade__track" data-8b-items="" data-8b-copies="1 children" aria-label="Children playing in Tumbli clothes">
            <li className="op-cap" style={{ '--opening-turn': "-24deg" } as CSSProperties}>
              <div className="op-cap__tilt">
                <div className="m-capsule">
                  <img fetchPriority="high" src="https://images.unsplash.com/flagged/photo-1575374183466-2da7ee59d6d8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2hpbGQlMjBwdWRkbGUlMjBib290c3xlbnwxfDF8fHwxNzkxNDYyNDY4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Toddler in red dungarees and a yellow sun hat at the edge of a lake" width="3456" height="5184" />
                </div>
              </div>
            </li>
            <li className="op-cap" style={{ '--opening-turn': "18deg" } as CSSProperties}>
              <div className="op-cap__tilt">
                <div className="m-capsule-2">
                  <img src="https://images.unsplash.com/photo-1695263747144-a52aa3739d62?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGtpZHMlMjBmYXNoaW9ufGVufDF8MXx8fDE3OTE0NjI0ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Girl in a teal puffer jacket and a tulle skirt blowing bubbles" width="3744" height="5616" />
                </div>
              </div>
            </li>
            <li className="op-cap" style={{ '--opening-turn': "-32deg" } as CSSProperties}>
              <div className="op-cap__tilt">
                <div className="m-capsule">
                  <img src="https://images.unsplash.com/photo-1578897367107-2828e351c8a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2lkcyUyMGZhc2hpb258ZW58MXwxfHx8MTc5MTQ2MjQ4Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Girl in a red ruffled dress holding out its skirt among autumn leaves" width="4000" height="5000" />
                </div>
              </div>
            </li>
            <li className="op-cap" style={{ '--opening-turn': "14deg" } as CSSProperties}>
              <div className="op-cap__tilt">
                <div className="m-capsule-2">
                  <img src="https://images.unsplash.com/photo-1706307121034-81829ec35a0d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2lkJTIwaG9vZGllJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ2MjQ2OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Smiling boy in a rust-orange jumper" width="4480" height="6720" />
                </div>
              </div>
            </li>
            <li className="op-cap" style={{ '--opening-turn': "-16deg" } as CSSProperties}>
              <div className="op-cap__tilt">
                <div className="m-capsule">
                  <img src="https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a2lkcyUyMGZhc2hpb258ZW58MXwxfHx8MTc5MTQ2MjQ4Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" alt="Boy in a green zip jacket stepping onto a skateboard" width="3452" height="5514" />
                </div>
              </div>
            </li>
            <li className="op-cap" style={{ '--opening-turn': "28deg" } as CSSProperties}>
              <div className="op-cap__tilt">
                <div className="m-capsule-2">
                  <img src="https://images.unsplash.com/photo-1773672826956-f530157406a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8a2lkcyUyMGtuaXQlMjBzd2VhdGVyfGVufDF8MXx8fDE3OTE0NjI0Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Toddler in a pink coat, knitted hat and rainbow scarf" width="4160" height="6240" />
                </div>
              </div>
            </li>
            <li className="op-cap" style={{ '--opening-turn': "-20deg" } as CSSProperties}>
              <div className="op-cap__tilt">
                <div className="m-capsule">
                  <img src="https://images.unsplash.com/photo-1707185771775-d3cb825903a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Z2lybCUyMHN0cmlwZWQlMjBzaGlydCUyMGNoaWxkfGVufDF8MXx8fDE3OTE0NjI0ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Girl spinning in a red and white striped top" width="4000" height="6000" />
                </div>
              </div>
            </li>
            <li className="op-cap" style={{ '--opening-turn': "22deg" } as CSSProperties}>
              <div className="op-cap__tilt">
                <div className="m-capsule-2">
                  <img src="https://images.unsplash.com/photo-1758513422399-68a0aff34c8d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a2lkcyUyMG91dGZpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDYyNDg2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Baby in a patterned romper holding a grown-up's hand, one arm in the air" width="3928" height="5889" />
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="op-second">
        <div className="op-panel">
          <div className="op-panel__text">
            <h2 className="m-text-3 op-panel__title">Clothes for the tumbling years.</h2>
            <p className="m-text op-panel__body">Cut for climbing frames and wet grass, sewn to outlast both, and made to be handed on to whoever is next.</p>
          </div>
          <div className="op-heap" data-8b-items="" data-8b-fixed="8">
            <div className="op-piece op-piece--photo">
              <div className="m-capsule">
                <img src="https://images.unsplash.com/photo-1739660223481-cd22f4219a86?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a2lkcyUyMGNsb3RoaW5nJTIwY29sb3JmdWwlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDYyNDg3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60" alt="Little girl in a pastel cardigan with embroidered flowers" width="3456" height="5184" loading="lazy" />
              </div>
            </div>
            <p className="op-piece op-piece--fact op-piece--ink">Double knees</p>
            <div className="op-piece op-piece--photo">
              <div className="m-capsule-2">
                <img src="https://images.unsplash.com/photo-1672369284630-6bcbb15febdb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8a2lkcyUyMGNsb3RoaW5nJTIwY29sb3JmdWwlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDYyNDg3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Girl in a pink and orange knitted jumper, one hand on her hip" width="4000" height="6000" loading="lazy" />
              </div>
            </div>
            <p className="op-piece op-piece--fact op-piece--white">Cuffs that roll down a size</p>
            <div className="op-piece op-piece--photo">
              <div className="m-capsule">
                <img src="https://images.unsplash.com/photo-1534880786429-7cb3199b7b0f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGtpZHMlMjBmYXNoaW9ufGVufDF8MXx8fDE3OTE0NjI0ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Toddler in an orange hooded jacket with fox ears" width="3648" height="5472" loading="lazy" />
              </div>
            </div>
            <p className="op-piece op-piece--fact op-piece--grey">A label for three names</p>
            <p className="op-piece op-piece--badge">Ages 1–10</p>
            <p className="op-piece op-piece--fact op-piece--ink">Organic cotton</p>
          </div>
        </div>
      </div>
    </section>
  );
}
