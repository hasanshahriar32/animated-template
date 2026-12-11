import type { CSSProperties } from 'react';

/** rooms: four rooms as wide photos over a blurred glow of the same photo, with seats, opening time, a caption and two notes; a title filling the width (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" className="l-rules l-rules--dark" aria-labelledby="rooms-title">
      <div className="l-wrap rm-head">
        <p className="rm-intro m-text">Four ways to sit at the coals, from a stool at the counter to a room of twenty. Every seat has its own grill and its own extraction hood.</p>
        <p className="rm-note m-text-4">Walk-ins at the bar · Tables by booking</p>
      </div>
      <div className="l-wrap rm-titlebox">
        <h2 id="rooms-title" className="rm-title" data-8b-motion="drift" style={{ '--len': "10" } as CSSProperties}>The rooms.</h2>
      </div>
      <div className="rm-list" data-8b-items=":scope > .rm-item" data-8b-fixed="4">
        <article className="rm-item">
          <div className="l-wrap rm-meta m-text-4">
            <span>Ground floor</span>
            <span><b>Seats</b>56 at 14 tables</span>
            <span><b>From</b>17:00</span>
          </div>
          <div className="rm-frame">
            <img className="rm-glow" src="https://images.unsplash.com/photo-1790427147937-50705ef373ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZnJpZW5kcyUyMGVhdGluZyUyMGtvcmVhbiUyMGJhcmJlY3VlfGVufDF8MHx8fDE3OTE0NzExMDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="" aria-hidden="true" width="320" height="213" loading="lazy" />
            {" "}
            <figure className="l-wrap rm-photo">
              <img src="https://images.unsplash.com/photo-1790427147937-50705ef373ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZnJpZW5kcyUyMGVhdGluZyUyMGtvcmVhbiUyMGJhcmJlY3VlfGVufDF8MHx8fDE3OTE0NzExMDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1590&amp;q=60" alt="Diners around small round tables in a busy restaurant at night, seen from the street" width="1600" height="1063" loading="lazy" />
            </figure>
          </div>
          <div className="l-wrap rm-cap">
            <h3 className="m-text-3">The coal room</h3>
            <p className="m-text">Fourteen tables, each with a grill sunk into its middle. Loud, warm and full by eight; the room most people mean when they say Hwaro.</p>
            <ul className="rm-tags m-text-4" data-8b-items=":scope > li">
              <li>Tables of two to six</li>
              <li>Booking advised</li>
            </ul>
          </div>
        </article>
        <article className="rm-item">
          <div className="l-wrap rm-meta m-text-4">
            <span>Counter</span>
            <span><b>Seats</b>10 stools</span>
            <span><b>From</b>17:00</span>
          </div>
          <div className="rm-frame">
            <img className="rm-glow" src="https://images.unsplash.com/photo-1661177866127-6b0c0d9e42e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8a29yZWFuJTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTQ3MTA5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="" aria-hidden="true" width="320" height="213" loading="lazy" />
            {" "}
            <figure className="l-wrap rm-photo">
              <img src="https://images.unsplash.com/photo-1661177866127-6b0c0d9e42e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8a29yZWFuJTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTQ3MTA5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1590&amp;q=60" alt="A lit glass counter of aged meat under a red neon sign" width="1600" height="1067" loading="lazy" />
            </figure>
          </div>
          <div className="l-wrap rm-cap">
            <h3 className="m-text-3">The ageing counter</h3>
            <p className="m-text">Ten stools facing the glass room where the beef hangs. The butcher cuts in front of you and tells you which side of the loin to start with.</p>
            <ul className="rm-tags m-text-4" data-8b-items=":scope > li">
              <li>Walk-in only</li>
              <li>Best for two</li>
            </ul>
          </div>
        </article>
        <article className="rm-item">
          <div className="l-wrap rm-meta m-text-4">
            <span>Back bar</span>
            <span><b>Seats</b>24 standing</span>
            <span><b>From</b>19:00</span>
          </div>
          <div className="rm-frame">
            <img className="rm-glow" src="https://images.unsplash.com/photo-1590189182193-1fd44f2b4048?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c29qdSUyMGdsYXNzZXN8ZW58MXwwfHx8MTc5MTQ3MTA3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="" aria-hidden="true" width="320" height="213" loading="lazy" />
            {" "}
            <figure className="l-wrap rm-photo">
              <img src="https://images.unsplash.com/photo-1590189182193-1fd44f2b4048?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c29qdSUyMGdsYXNzZXN8ZW58MXwwfHx8MTc5MTQ3MTA3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1590&amp;q=60" alt="Two hands clinking small glasses of soju over a table of food" width="1600" height="1067" loading="lazy" />
            </figure>
          </div>
          <div className="l-wrap rm-cap">
            <h3 className="m-text-3">The soju bar</h3>
            <p className="m-text">Twelve soju, three makgeolli on tap and a short list of bar plates from the grill. The last orders of the night are always taken here.</p>
            <ul className="rm-tags m-text-4" data-8b-items=":scope > li">
              <li>Until 01:00</li>
              <li>No booking</li>
            </ul>
          </div>
        </article>
        <article className="rm-item">
          <div className="l-wrap rm-meta m-text-4">
            <span>Upstairs</span>
            <span><b>Seats</b>up to 20</span>
            <span><b>From</b>12:00 at weekends</span>
          </div>
          <div className="rm-frame">
            <img className="rm-glow" src="https://images.unsplash.com/photo-1624639644241-fb03ff7b30ce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZnJpZW5kcyUyMGVhdGluZyUyMGtvcmVhbiUyMGJhcmJlY3VlfGVufDF8MHx8fDE3OTE0NzExMDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="" aria-hidden="true" width="320" height="213" loading="lazy" />
            {" "}
            <figure className="l-wrap rm-photo">
              <img src="https://images.unsplash.com/photo-1624639644241-fb03ff7b30ce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZnJpZW5kcyUyMGVhdGluZyUyMGtvcmVhbiUyMGJhcmJlY3VlfGVufDF8MHx8fDE3OTE0NzExMDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1590&amp;q=60" alt="Friends laughing at a dinner table against a brick wall" width="1600" height="1069" loading="lazy" />
            </figure>
          </div>
          <div className="l-wrap rm-cap">
            <h3 className="m-text-3">The back room</h3>
            <p className="m-text">One long table, four grills and a door that closes. Birthdays, leaving dos and teams who have earned it; the long table set feeds everyone.</p>
            <ul className="rm-tags m-text-4" data-8b-items=":scope > li">
              <li>Private hire</li>
              <li>Deposit £10 a head</li>
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
