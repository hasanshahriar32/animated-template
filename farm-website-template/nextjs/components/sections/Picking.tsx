/** how-picking-works: six numbered steps of a picking day in a grid, three with photos */
export default function Picking() {
  return (
    <section id="picking" data-8b-section="how-picking-works">
      <div className="picking__head">
        <h2 className="picking__title m-text-3">How a picking day goes</h2>
        <p className="picking__lead m-text-5">No tickets to print and nothing to pay at the gate. Bring a hat and leave the good shoes at home.</p>
      </div>
      <ol className="picking__grid" data-8b-items="">
        <li className="picking__cell">
          <span className="picking__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <span className="picking__num m-badge" data-8b-motion="stamp" data-8b-enter="92%">1</span>
          {" "}
          <h3 className="m-text-6">Book a slot, or just come</h3>
          <p className="picking__text m-text">Weekend mornings fill up by Thursday. On weekdays there's nearly always room at the gate.</p>
        </li>
        <li className="picking__cell">
          <span className="picking__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <span className="picking__num m-badge" data-8b-motion="stamp" data-8b-enter="92%">2</span>
          {" "}
          <figure className="picking__photo">
            <img src="https://images.unsplash.com/photo-1599678914948-8e0a39f42a31?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXBwbGUlMjBvcmNoYXJkJTIwcGlja2luZ3xlbnwxfDB8fHwxNzkxNTU2NDQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="Red apples in stacked crates on a cart" width="1600" height="1200" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Collect your trays</h3>
          <p className="picking__text m-text">Borrow trays and punnets at the weighing hut. We weigh them empty, so you only pay for fruit.</p>
        </li>
        <li className="picking__cell">
          <span className="picking__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <span className="picking__num m-badge" data-8b-motion="stamp" data-8b-enter="92%">3</span>
          {" "}
          <h3 className="m-text-6">Follow the flags</h3>
          <p className="picking__text m-text">A red flag at the end of a row means it's open today. A white one means the row is resting.</p>
        </li>
        <li className="picking__cell">
          <span className="picking__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <span className="picking__num m-badge" data-8b-motion="stamp" data-8b-enter="92%">4</span>
          {" "}
          <figure className="picking__photo">
            <img src="https://images.unsplash.com/photo-1662739536982-c2223eda963c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHBpY2slMjB5b3VyJTIwb3duJTIwc3RyYXdiZXJyaWVzfGVufDF8MHx8fDE3OTE1NTY0MjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" alt="Two hands holding a bunch of freshly picked strawberries" width="1600" height="1200" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Pick, taste, carry on</h3>
          <p className="picking__text m-text">A few in the mouth is part of it. Leave the white-shouldered ones; they'll be red by Saturday.</p>
        </li>
        <li className="picking__cell">
          <span className="picking__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <span className="picking__num m-badge" data-8b-motion="stamp" data-8b-enter="92%">5</span>
          {" "}
          <h3 className="m-text-6">Weigh at the hut</h3>
          <p className="picking__text m-text">Bring the trays back to the scales and pay by the kilo, by card or in cash.</p>
        </li>
        <li className="picking__cell">
          <span className="picking__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          {" "}
          <span className="picking__num m-badge" data-8b-motion="stamp" data-8b-enter="92%">6</span>
          {" "}
          <figure className="picking__photo">
            <img src="https://images.unsplash.com/photo-1761467233026-fe359fba9f24?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d2VsbGluZ3RvbiUyMGJvb3RzJTIwZ3Jhc3N8ZW58MXwwfHx8MTc5MTU1NjUyNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Rubber boots on wooden planks beside wet grass" width="1600" height="1067" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Rinse your boots</h3>
          <p className="picking__text m-text">There's a tap and a brush by the gate, and a shelf of our jam right next to it.</p>
        </li>
      </ol>
    </section>
  );
}
