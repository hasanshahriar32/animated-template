import type { CSSProperties } from 'react';

/** milks: three bands (cow, ewe, goat), each with a photo of the animals, a black field with a giant word and a short text (animation: scene:milks) */
export default function Milks() {
  return (
    <section id="milks" data-8b-section="milks" aria-labelledby="milks-title">
      <div className="milks__head">
        <h2 className="m-text-3" id="milks-title">Three milks, three tempers</h2>
        <p className="m-text-5">The milk sets a cheese’s character long before the cellar does. Ask at the counter and we’ll cut you a sliver of each.</p>
      </div>
      <div className="milks__rows" data-8b-items=":scope > .milks__row" data-8b-fixed="3">
        <article className="milks__row" style={{ '--milks-span-milks-field-bg-scale-from-2': "2.1053" } as CSSProperties}>
          <figure className="milks__photo">
            <img src="https://images.unsplash.com/photo-1637906212803-5878175b5376?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZGFpcnklMjBjb3clMjBwb3J0cmFpdHxlbnwxfDB8fHwxNzkxNDExODYwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A brown Jersey cow standing in a green field" width="6000" height="4000" loading="lazy" />
          </figure>
          <div className="milks__field">
            <span className="milks__field-bg" aria-hidden="true" />
            {" "}
            <h3 className="m-text-6 milks__word" style={{ '--len': "3" } as CSSProperties}>Cow</h3>
            <div className="milks__copy">
              <p className="m-text">The long keepers. Cloth-bound Cheddars, alpine wheels and the blues: sweet, savoury and built to age for years.</p>
              <p className="m-text-4 milks__list">Fossdyke Cloth Cheddar · Comté · Hartside Blue</p>
            </div>
          </div>
        </article>
        <article className="milks__row milks__row--flip" style={{ '--milks-span-milks-field-bg-scale-from-2': "2.1053" } as CSSProperties}>
          <figure className="milks__photo">
            <img src="https://images.unsplash.com/photo-1763105997556-03e857b94923?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2hlZXAlMjBmbG9jayUyMGhpbGxzaWRlfGVufDF8MHx8fDE3OTE0MTE4NjB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Sheep grazing on a green hillside under a blue sky" width="4592" height="3448" loading="lazy" />
          </figure>
          <div className="milks__field">
            <span className="milks__field-bg" aria-hidden="true" />
            {" "}
            <h3 className="m-text-6 milks__word" style={{ '--len': "3" } as CSSProperties}>Ewe</h3>
            <div className="milks__copy">
              <p className="m-text">Richer and nuttier, with more fat and a sweetness that turns to caramel as the wheel ages.</p>
              <p className="m-text-4 milks__list">Wensley Ewe · Coombe Tomme · Old Ewe Pecorino</p>
            </div>
          </div>
        </article>
        <article className="milks__row" style={{ '--milks-span-milks-field-bg-scale-from-2': "2.1629" } as CSSProperties}>
          <figure className="milks__photo">
            <img src="https://images.unsplash.com/photo-1568924352485-cc50a5b7f53b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z29hdCUyMGhlcmQlMjBtb3VudGFpbnxlbnwxfDB8fHwxNzkxNDExODYxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Goats grazing on a mountain pasture" width="7952" height="5304" loading="lazy" />
          </figure>
          <div className="milks__field">
            <span className="milks__field-bg" aria-hidden="true" />
            {" "}
            <h3 className="m-text-6 milks__word" style={{ '--len': "4" } as CSSProperties}>Goat</h3>
            <div className="milks__copy">
              <p className="m-text">Bright, lemony and best young: ash-dusted logs, crottins and the odd round wrapped in a chestnut leaf.</p>
              <p className="m-text-4 milks__list">Ashgrove Crottin · Ashgrove Log · Leaf-wrapped round</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
