/** lifeguards: black section: heading and text above four lifeguard portraits with name, role and note; an orange frame walks the row (animation: scene:crew) */
export default function Crew() {
  return (
    <section id="crew" data-8b-section="lifeguards">
      <div className="wrap">
        <div className="crew__head">
          <h2 className="m-text-3" data-8b-motion="surface" data-8b-enter="90%">Forty lifeguards. Eyes on every lane.</h2>
          <p className="m-text" data-8b-motion="surface" data-8b-enter="90%">There is a guard at the bottom of every slide and two on the wave pool at all times. The water is tested every hour, and the numbers go up on the board by the gate.</p>
        </div>
        <ul className="crew__row" data-8b-items=":scope > li">
          <li className="crew__person">
            <figure className="crew__photo">
              <img src="https://images.unsplash.com/photo-1669151030267-7e7f82c3b2a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3dpbW1lciUyMHBvcnRyYWl0JTIwd2V0JTIwaGFpcnxlbnwxfDF8fHwxNzkxNDcxNTkwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A weathered man in a wetsuit laughing on the beach, hair blown back" width="1600" height="2240" loading="lazy" />
            </figure>
            <h3 className="m-text-7">Dougie Reid</h3>
            <p className="m-text-5 crew__role">Head lifeguard</p>
            <p className="m-text crew__note">Twenty-two summers on the stand. Spots a tired swimmer from across the wave pool.</p>
          </li>
          <li className="crew__person">
            <figure className="crew__photo">
              <img src="https://images.unsplash.com/photo-1564564321441-e96763888581?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHN3aW0lMjBjb2FjaCUyMHBvcnRyYWl0fGVufDF8MHx8fDE3OTE0NzE1ODl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="A smiling woman in a red cap by the water" width="1600" height="1060" loading="lazy" />
            </figure>
            <h3 className="m-text-7">Hana Kovač</h3>
            <p className="m-text-5 crew__role">Slide marshal</p>
            <p className="m-text crew__note">Runs the top of the tower: one rider at a time, no exceptions, plenty of jokes.</p>
          </li>
          <li className="crew__person">
            <figure className="crew__photo">
              <img src="https://images.unsplash.com/photo-1586730621413-82bd62409eed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3dpbSUyMGNvYWNoJTIwcG9ydHJhaXR8ZW58MXwwfHx8MTc5MTQ3MTU4OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A bearded swimmer in a pink cap and goggles leaning on the pool edge, smiling" width="1600" height="1067" loading="lazy" />
            </figure>
            <h3 className="m-text-7">Tomás Ferreira</h3>
            <p className="m-text-5 crew__role">Swim school lead</p>
            <p className="m-text crew__note">Has taught three thousand children to float, and a few of their parents.</p>
          </li>
          <li className="crew__person">
            <figure className="crew__photo">
              <img src="https://images.unsplash.com/photo-1581232158426-db5b62736d3e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3dpbSUyMGNvYWNoJTIwcG9ydHJhaXR8ZW58MXwwfHx8MTc5MTQ3MTU4OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="A woman resting her arms on the edge of a bright blue pool" width="1600" height="1434" loading="lazy" />
            </figure>
            <h3 className="m-text-7">Jill Hartley</h3>
            <p className="m-text-5 crew__role">Water quality</p>
            <p className="m-text crew__note">Tests every pool on the hour and writes the numbers on the board by the gate.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
