import type { CSSProperties } from 'react';

/** people: giant People title and four portraits with names and roles (animation: scene:people) */
export default function People() {
  return (
    <section id="people" data-8b-section="people">
      <div className="mq" data-8b-motion="marquee">
        <div className="mq__track">
          <div className="mq__pair" data-8b-copies="4">
            <h2 className="m-text-3" style={{ '--len': "6" } as CSSProperties}>People</h2>
            <span className="mq__star" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <g>
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(0 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(30 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(60 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(90 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(120 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(150 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(180 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(210 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(240 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(270 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(300 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(330 50 50)" />
                </g>
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div className="pp__intro">
        <p className="m-text-2 pp__lead">Nurses, scientists and GPs on one corridor. <span className="m-text-2__dim">Your sample stays with the people who will read it.</span></p>
      </div>
      <ul className="pp__row" data-8b-items="">
        <li className="pp__person" style={{ '--people-li-pp-person-translate-from-2': "34.004%", '--people-li-pp-person-translate-from-2-m': "33.966%" } as CSSProperties}>
          <figure>
            <div className="pp__photo">
              <img src="https://images.unsplash.com/photo-1791238662555-1df3727c1ebf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9ydHJhaXQlMjBtYW4lMjBvcmFuZ2UlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE0NzEyMTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Kwame Mensah, arms folded, against an orange wall" width="1067" height="1600" loading="lazy" />
            </div>
            <figcaption className="pp__caption">
              <span className="m-text-5">Kwame Mensah</span>
              <span className="m-text-4">Lead nurse</span>
            </figcaption>
          </figure>
        </li>
        <li className="pp__person" style={{ '--people-li-pp-person-translate-from-2': "10.001%", '--people-li-pp-person-translate-from-2-m': "9.99%" } as CSSProperties}>
          <figure>
            <div className="pp__photo">
              <img src="https://images.unsplash.com/photo-1609436132311-e4b0c9370469?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aGVhZHNob3QlMjBwbGFpbiUyMGJhY2tkcm9wJTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNDcxMjQ1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Amira Saleh in a grey jacket against a pale backdrop" width="1067" height="1600" loading="lazy" />
            </div>
            <figcaption className="pp__caption">
              <span className="m-text-5">Amira Saleh</span>
              <span className="m-text-4">Biomedical scientist</span>
            </figcaption>
          </figure>
        </li>
        <li className="pp__person" style={{ '--people-li-pp-person-translate-from-2': "46.005%", '--people-li-pp-person-translate-from-2-m': "45.954%" } as CSSProperties}>
          <figure>
            <div className="pp__photo">
              <img src="https://images.unsplash.com/photo-1649532354766-2d845cf3f997?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGhlYWRzaG90JTIwcGxhaW4lMjBiYWNrZHJvcCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQ3MTI0NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Daniel Osei, smiling in glasses, against patterned teal wallpaper" width="1064" height="1600" loading="lazy" />
            </div>
            <figcaption className="pp__caption">
              <span className="m-text-5">Daniel Osei</span>
              <span className="m-text-4">GP, reporting</span>
            </figcaption>
          </figure>
        </li>
        <li className="pp__person" style={{ '--people-li-pp-person-translate-from-2': "22.002%", '--people-li-pp-person-translate-from-2-m': "21.978%" } as CSSProperties}>
          <figure>
            <div className="pp__photo">
              <img src="https://images.unsplash.com/photo-1589729132389-8f0e0b55b91e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGVhZHNob3QlMjBwbGFpbiUyMGJhY2tkcm9wJTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNDcxMjQ1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Maja Kowalska in a black leather jacket against a white wall" width="1200" height="1600" loading="lazy" />
            </div>
            <figcaption className="pp__caption">
              <span className="m-text-5">Maja Kowalska</span>
              <span className="m-text-4">Phlebotomist</span>
            </figcaption>
          </figure>
        </li>
      </ul>
    </section>
  );
}
