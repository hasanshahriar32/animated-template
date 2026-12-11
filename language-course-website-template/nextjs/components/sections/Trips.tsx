/** trips: four postcards (Lisbon, Lyon, Osaka, Oaxaca) that travel sideways on a pinned pink screen, each stamped with a greeting (animation: scene:trips) */
export default function Trips() {
  return (
    <section id="trips" data-8b-section="trips">
      <div className="tr__stage">
        <div className="l-wrap tr__head">
          <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">Weekends abroad</span> <span className="m-heading__line m-heading__accent">Say it where they say it</span></h2>
          <p className="m-lead">Twice a year a teacher takes a small group to practise on the locals. No tour buses, no English menus.</p>
        </div>
        <div className="tr__viewport">
          <ul className="tr__track" data-8b-items=":scope > li">
            <li className="tr__trip">
              <figure className="m-card tr__photo">
                <img className="m-card__img" src="https://images.unsplash.com/photo-1701556500694-c8932537eef4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bGlzYm9uJTIwc3RyZWV0JTIwdHJhbXxlbnwxfDF8fHwxNzkxMzY1NTE0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60" alt="A yellow tram climbs a Lisbon street with the river behind it" width="1600" height="2133" loading="lazy" />
                <span className="m-card__peel" aria-hidden="true" />
              </figure>
              {" "}
              <span className="tr__stamp" aria-hidden="true">
                <span lang="pt">Olá</span>
                <small>Lisboa</small>
              </span>
              {" "}
              <h3 className="m-title">Lisbon</h3>
              <p className="m-text tr__facts">Portuguese · 4 days in May · from $1,180</p>
              <p className="m-text">Tram 28, a tasca lunch and a fado night where you order without pointing.</p>
            </li>
            <li className="tr__trip">
              <figure className="m-card tr__photo">
                <img className="m-card__img" src="https://images.unsplash.com/photo-1710528088223-ffab40a20056?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bHlvbiUyMG9sZCUyMHRvd24lMjBzdHJlZXR8ZW58MXwxfHx8MTc5MTM2NTUxNHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60" alt="People walk through a stone archway towards a hilltop basilica in Lyon" width="1600" height="2522" loading="lazy" />
                <span className="m-card__peel" aria-hidden="true" />
              </figure>
              {" "}
              <span className="tr__stamp" aria-hidden="true">
                <span lang="fr">Salut</span>
                <small>Lyon</small>
              </span>
              {" "}
              <h3 className="m-title">Lyon</h3>
              <p className="m-text tr__facts">French · 3 days in June · from $1,240</p>
              <p className="m-text">Market mornings, long bouchon lunches and a bookseller who corrects your accent.</p>
            </li>
            <li className="tr__trip">
              <figure className="m-card tr__photo">
                <img className="m-card__img" src="https://images.unsplash.com/photo-1558446007-3a966405afd9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b3Nha2ElMjBzdHJlZXQlMjBuaWdodHxlbnwxfDF8fHwxNzkxMzY1NTE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60" alt="Neon signs and a lit tower over a busy Osaka street at night" width="1600" height="2400" loading="lazy" />
                <span className="m-card__peel" aria-hidden="true" />
              </figure>
              {" "}
              <span className="tr__stamp" aria-hidden="true">
                <span lang="ja-Latn">Konnichiwa</span>
                <small>Osaka</small>
              </span>
              {" "}
              <h3 className="m-title">Osaka</h3>
              <p className="m-text tr__facts">Japanese · 6 days in April · from $2,650</p>
              <p className="m-text">Street food, a night in a ryokan and the nerve to say sumimasen to a stranger.</p>
            </li>
            <li className="tr__trip">
              <figure className="m-card tr__photo">
                <img className="m-card__img" src="https://images.unsplash.com/photo-1780094188585-cea7ea53c821?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b2F4YWNhJTIwY29sb3JmdWwlMjBzdHJlZXR8ZW58MXwxfHx8MTc5MTM2NTUxNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60" alt="Pink and blue houses along a sunny street in Oaxaca" width="1600" height="2134" loading="lazy" />
                <span className="m-card__peel" aria-hidden="true" />
              </figure>
              {" "}
              <span className="tr__stamp" aria-hidden="true">
                <span lang="es">Hola</span>
                <small>Oaxaca</small>
              </span>
              {" "}
              <h3 className="m-title">Oaxaca</h3>
              <p className="m-text tr__facts">Spanish · 5 days in November · from $1,390</p>
              <p className="m-text">A mole class, a mezcal tasting and long evenings of conversation in the zócalo.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
