import type { CSSProperties } from 'react';

/** counter: five cheeses on a stepped skyline of tall panels, each with a label of milk, age, name and price (animation: scene:counter) */
export default function Counter() {
  return (
    <section id="counter" data-8b-section="counter" aria-labelledby="counter-title">
      <div className="counter__head">
        <h2 className="m-text-3" id="counter-title">On the counter this week</h2>
        <div className="counter__intro">
          <p className="m-text-5">Everything is cut from the whole wheel while you wait, from 100 g. Prices are per kilo; ask for a taste of anything before you buy.</p>
          {" "}
          <a className="m-link" href="#visit">
            <span className="m-link__label">Order for collection</span>
            <span className="m-link__icon" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <ul className="counter__row" data-8b-items=":scope > .counter__item">
        <li className="counter__item" style={{ '--h': ".8", '--w': "1" } as CSSProperties}>
          <div className="m-label">
            <span className="m-label__meta">Cow · raw milk</span>
            <span className="m-label__meta">22 months</span>
            {" "}
            <span className="m-label__name">Fossdyke Cloth Cheddar</span>
            <span className="m-label__price">£38.40 / kg</span>
          </div>
          <figure className="counter__photo">
            <img src="https://images.unsplash.com/photo-1654184735305-c4d304006f15?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2xvdGhib3VuZCUyMGNoZWRkYXJ8ZW58MXwxfHx8MTc5MTQxMTgzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="Crumbly pieces of cloth-bound cheese on a dark wooden board" width="3648" height="5472" loading="lazy" />
          </figure>
        </li>
        <li className="counter__item" style={{ '--h': ".62", '--w': ".86" } as CSSProperties}>
          <div className="m-label">
            <span className="m-label__meta">Cow · pasteurised</span>
            <span className="m-label__meta">14 weeks</span>
            {" "}
            <span className="m-label__name">Hartside Blue</span>
            <span className="m-label__price">£34.00 / kg</span>
          </div>
          <figure className="counter__photo">
            <img src="https://images.unsplash.com/photo-1595404640725-f179aff5ab1c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Ymx1ZSUyMGNoZWVzZXxlbnwxfDF8fHwxNzkxNDExODM0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="A wedge of creamy blue cheese on a plate beside honey" width="3361" height="5041" loading="lazy" />
          </figure>
        </li>
        <li className="counter__item" style={{ '--h': "1", '--w': ".94" } as CSSProperties}>
          <div className="m-label">
            <span className="m-label__meta">Cow · raw milk</span>
            <span className="m-label__meta">24 months</span>
            {" "}
            <span className="m-label__name">Comté, Mont Vachère</span>
            <span className="m-label__price">£42.00 / kg</span>
          </div>
          <figure className="counter__photo">
            <img src="https://images.unsplash.com/photo-1607474485810-259c5552ba7d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2xvdGhib3VuZCUyMGNoZWRkYXJ8ZW58MXwxfHx8MTc5MTQxMTgzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="The rind of a large alpine wheel with its stamped label" width="3709" height="5563" loading="lazy" />
          </figure>
        </li>
        <li className="counter__item" style={{ '--h': ".72", '--w': ".78" } as CSSProperties}>
          <div className="m-label">
            <span className="m-label__meta">Goat · raw milk</span>
            <span className="m-label__meta">3 weeks</span>
            {" "}
            <span className="m-label__name">Ashgrove Crottin</span>
            <span className="m-label__price">£4.20 each</span>
          </div>
          <figure className="counter__photo">
            <img src="https://images.unsplash.com/photo-1568092219855-24d322238fbd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z29hdCUyMGNoZWVzZSUyMGxvZ3xlbnwxfDF8fHwxNzkxNDExODM1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="Small fresh goat’s cheeses topped with berries on a tray" width="3024" height="4032" loading="lazy" />
          </figure>
        </li>
        <li className="counter__item" style={{ '--h': ".54", '--w': ".9" } as CSSProperties}>
          <div className="m-label">
            <span className="m-label__meta">Ewe · raw milk</span>
            <span className="m-label__meta">6 months</span>
            {" "}
            <span className="m-label__name">Wensley Ewe</span>
            <span className="m-label__price">£44.00 / kg</span>
          </div>
          <figure className="counter__photo">
            <img src="https://images.unsplash.com/photo-1655662844300-e59c3d2e7587?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2hlZXAlMjBtaWxrJTIwY2hlZXNlfGVufDF8MXx8fDE3OTE0MTE4Mzd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A wedge of pale hard sheep’s cheese on a wooden board" width="2214" height="3936" loading="lazy" />
          </figure>
        </li>
      </ul>
    </section>
  );
}
