import type { CSSProperties } from 'react';

/** prices: "Cup, cone or a whole pint": a photo of five cones and five priced sticker rows, with toppings */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices" className="prices">
      <p className="m-text-3">Same price for every flavour, always.</p>
      <h2 className="m-text-2 prices__title">Cup, cone or a <span className="m-hl">whole pint</span></h2>
      <div className="prices__sheet m-surface">
        <div className="prices__photo m-photo" data-8b-motion="stick" style={{ '--stick-rotate-to': "7deg", '--stick-translate-y-to': "0px", '--stick-delay': "0s" } as CSSProperties} data-8b-enter="90%">
          <img src="https://images.unsplash.com/photo-1589378884250-431463f05637?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aWNlJTIwY3JlYW0lMjBjbGFzcyUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE0NDAxMzZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" alt="Five waffle cones with different scoops laid in a row" width="800" height="600" loading="lazy" />
        </div>
        <ul className="prices__rows" data-8b-items=":scope > li">
          <li className="prices__row">
            <h3 className="m-text-4 prices__name">One scoop</h3>
            <p className="m-text">In a cup, or in a cone we baked this morning.</p>
            <p className="prices__price" data-8b-motion="stick" style={{ '--stick-rotate-to': "0deg", '--stick-translate-y-to': "0px", '--stick-delay': "0.06s" } as CSSProperties} data-8b-enter="90%">£3.20</p>
          </li>
          <li className="prices__row">
            <h3 className="m-text-4 prices__name">Two scoops</h3>
            <p className="m-text">Two flavours, or the same one twice. We won’t judge.</p>
            <p className="prices__price" data-8b-motion="stick" style={{ '--stick-rotate-to': "0deg", '--stick-translate-y-to': "0px", '--stick-delay': "0.12s" } as CSSProperties} data-8b-enter="90%">£5.40</p>
          </li>
          <li className="prices__row">
            <h3 className="m-text-4 prices__name">Three scoops</h3>
            <p className="m-text">Comes with a second spoon whether you ask or not.</p>
            <p className="prices__price" data-8b-motion="stick" style={{ '--stick-rotate-to': "0deg", '--stick-translate-y-to': "0px", '--stick-delay': "0.18s" } as CSSProperties} data-8b-enter="90%">£7.20</p>
          </li>
          <li className="prices__row">
            <h3 className="m-text-4 prices__name">A pint to go</h3>
            <p className="m-text">Packed to order in a lined bag, any two flavours.</p>
            <p className="prices__price" data-8b-motion="stick" style={{ '--stick-rotate-to': "0deg", '--stick-translate-y-to': "0px", '--stick-delay': "0s" } as CSSProperties} data-8b-enter="90%">£9.50</p>
          </li>
          <li className="prices__row">
            <h3 className="m-text-4 prices__name">The family tub</h3>
            <p className="m-text">A litre and a half, three flavours side by side.</p>
            <p className="prices__price" data-8b-motion="stick" style={{ '--stick-rotate-to': "0deg", '--stick-translate-y-to': "0px", '--stick-delay': "0.06s" } as CSSProperties} data-8b-enter="90%">£17</p>
          </li>
        </ul>
        <p className="m-text prices__extras"><strong>Toppings, 80p each:</strong> hot fudge · brown butter crumbs · sea salt flakes · toasted hazelnuts · rye crunch</p>
        <p className="m-text-5 prices__note">Tasting spoons are free. Ask for two.</p>
      </div>
    </section>
  );
}
