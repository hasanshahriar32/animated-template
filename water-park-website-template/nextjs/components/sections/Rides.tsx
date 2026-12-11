/** rides: four full-screen ride sheets that stack as you scroll, each with a photo, name, zone, spec and one line (animation: scene:rides) */
export default function Rides() {
  return (
    <section id="rides" data-8b-section="rides">
      <div className="rides__head wrap">
        <h2 className="m-text-3" data-8b-motion="surface" data-8b-enter="90%">The big four</h2>
        <p className="m-text rides__intro" data-8b-motion="surface" data-8b-enter="90%">Twenty-two slides in the park. These four are the ones with a queue, and the queue is worth it.</p>
      </div>
      <ol className="rides__list" data-8b-items=":scope > li">
        <li className="rides__item">
          <article className="rides__sheet">
            <figure className="rides__photo">
              <img src="https://images.unsplash.com/photo-1691293882027-177e51726845?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d2F0ZXIlMjBzbGlkZXxlbnwxfDB8fHwxNzkxNDcxNTE2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Looking up a red open slide from the splash pool to the platform under a cloudy sky" width="1600" height="1088" loading="lazy" />
            </figure>
            <div className="rides__meta wrap">
              <h3 className="m-text-2 rides__name">The Kraken</h3>
              {" "}
              <span className="rides__rule" aria-hidden="true" />
              {" "}
              <p className="m-text-7 rides__zone">Thrill Tower</p>
              <p className="m-text-5 rides__spec">Trapdoor drop · 18 metres · from 1.3 m tall</p>
            </div>
            <p className="rides__line">Stand on the trapdoor, hear the countdown, lose the floor. Two seconds of nothing, then the longest scream in Leeds.</p>
          </article>
        </li>
        <li className="rides__item">
          <article className="rides__sheet">
            <figure className="rides__photo">
              <img src="https://images.unsplash.com/photo-1603971226634-399526e508f5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d2F0ZXIlMjBzbGlkZXxlbnwxfDB8fHwxNzkxNDcxNTE2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Clear blue and orange spiral tubes wound around a white tower against a blue sky" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="rides__meta wrap">
              <h3 className="m-text-2 rides__name">Corkscrew</h3>
              {" "}
              <span className="rides__rule" aria-hidden="true" />
              {" "}
              <p className="m-text-7 rides__zone">Thrill Tower</p>
              <p className="m-text-5 rides__spec">Twin spiral tubes · 140 metres · from 1.2 m tall</p>
            </div>
            <p className="rides__line">Two clear tubes wound round each other. Race a friend, watch them through the wall, lose by a splash.</p>
          </article>
        </li>
        <li className="rides__item">
          <article className="rides__sheet">
            <figure className="rides__photo">
              <img src="https://images.unsplash.com/photo-1775807319100-caeac311698f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGF6eSUyMHJpdmVyfGVufDF8MHx8fDE3OTE0NzE1MTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="From above, rings of swimmers drifting down a turquoise lazy river between palms" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="rides__meta wrap">
              <h3 className="m-text-2 rides__name">The Long Way Round</h3>
              {" "}
              <span className="rides__rule" aria-hidden="true" />
              {" "}
              <p className="m-text-7 rides__zone">The Lagoon</p>
              <p className="m-text-5 rides__spec">Lazy river · 400 metres · all ages</p>
            </div>
            <p className="rides__line">Grab a ring and let the current do the rest: under the bridge, past the palms and round again.</p>
          </article>
        </li>
        <li className="rides__item">
          <article className="rides__sheet">
            <figure className="rides__photo">
              <img src="https://images.unsplash.com/photo-1597097141677-2483d4ad83a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdhdmUlMjBwb29sfGVufDF8MHx8fDE3OTE0NzE1MTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A young surfer in a yellow helmet carving inside a curling wave" width="1600" height="1008" loading="lazy" />
            </figure>
            <div className="rides__meta wrap">
              <h3 className="m-text-2 rides__name">Big Swell</h3>
              {" "}
              <span className="rides__rule" aria-hidden="true" />
              {" "}
              <p className="m-text-7 rides__zone">The Lagoon</p>
              <p className="m-text-5 rides__spec">Wave pool · waves up to 1.8 m · board sessions</p>
            </div>
            <p className="rides__line">Every ten minutes the horn goes and the deep end stands up. Board sessions on weekday evenings.</p>
          </article>
        </li>
      </ol>
    </section>
  );
}
