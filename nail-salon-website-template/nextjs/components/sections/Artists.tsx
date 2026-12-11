import type { CSSProperties } from 'react';

/** artists: four artists as glass strips with name, specialty and working days, each with a photo of their work (demo: Mara Osei, Juno Bell, Ines Varga, Theo Lam) */
export default function Artists() {
  return (
    <section className="artists" id="artists" data-8b-section="artists">
      <span className="artists__orb" aria-hidden="true" data-8b-motion="drift" data-depth="1.6" style={{ '--drift-translate-y-from': "48vh" } as CSSProperties} />
      {" "}
      <div className="wrap">
        <div className="artists__head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Four people, six tables</h2>
          <p className="m-text-4">Each artist keeps her own lamp and her own regulars. Book one by name, or tell us the finish and we will match you.</p>
        </div>
        <ul className="artists__list" data-8b-items=":scope > .artist">
          <li className="artist">
            <figure className="artist__photo">
              <img src="https://images.unsplash.com/photo-1735236007245-9dc6e28bbe56?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bmFpbCUyMGFydHxlbnwxfDB8fHwxNzkxNDEwMzgwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="Nails hand-painted with white winter trees on blue and grey" width="1200" height="933" loading="lazy" />
            </figure>
            <div className="artist__strip m-surface" data-8b-motion="glint" data-8b-enter="75%">
              <h3 className="m-text-2 artist__name">Mara Osei</h3>
              <div className="artist__meta">
                <p className="m-text-3">Hand-painting and fine line</p>
                <p className="m-text-3">Tuesday to Saturday</p>
              </div>
            </div>
          </li>
          <li className="artist">
            <figure className="artist__photo">
              <img src="https://images.unsplash.com/photo-1777288390469-828f8816231c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fG5haWwlMjBhcnR8ZW58MXwwfHx8MTc5MTQxMDM4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="Almond nails in black, silver and gold metallic patterns, with chunky gold rings" width="1200" height="724" loading="lazy" />
            </figure>
            <div className="artist__strip m-surface" data-8b-motion="glint" data-8b-enter="75%">
              <h3 className="m-text-2 artist__name">Juno Bell</h3>
              <div className="artist__meta">
                <p className="m-text-3">Chrome and metallics</p>
                <p className="m-text-3">Wednesday to Sunday</p>
              </div>
            </div>
          </li>
          <li className="artist">
            <figure className="artist__photo">
              <img src="https://images.unsplash.com/photo-1704757671022-e023c45c9d2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZnJlbmNoJTIwbWFuaWN1cmV8ZW58MXwwfHx8MTc5MTQxMDM4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Soft white ombre nails beside two pink orchid flowers" width="1200" height="800" loading="lazy" />
            </figure>
            <div className="artist__strip m-surface" data-8b-motion="glint" data-8b-enter="75%">
              <h3 className="m-text-2 artist__name">Ines Varga</h3>
              <div className="artist__meta">
                <p className="m-text-3">Nail health and bare sets</p>
                <p className="m-text-3">Tuesday to Friday</p>
              </div>
            </div>
          </li>
          <li className="artist">
            <figure className="artist__photo">
              <img src="https://images.unsplash.com/photo-1748163432725-454f46f68340?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjZ8fG1hbmljdXJlfGVufDF8MXx8fDE3OTE0MTA0MTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="Two hands with short glossy red nails against a pale wall" width="1200" height="1800" loading="lazy" style={{ objectPosition: "50% 30%" }} />
            </figure>
            <div className="artist__strip m-surface" data-8b-motion="glint" data-8b-enter="75%">
              <h3 className="m-text-2 artist__name">Theo Lam</h3>
              <div className="artist__meta">
                <p className="m-text-3">Sculpted length</p>
                <p className="m-text-3">Thursday to Sunday</p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
