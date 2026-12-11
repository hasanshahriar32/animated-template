/** table: a large held photo beside a text column: four meals, two photos, the cook's quote and a booking button */
export default function Table() {
  return (
    <section id="table" className="table" data-8b-section="table">
      <div className="table__held">
        <div className="ph" data-8b-motion="drift">
          <div className="ph__in">
            <img src="https://images.unsplash.com/photo-1772352214475-12f9a75618d8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YnJlYWtmYXN0JTIwdGFibGUlMjB0ZXJyYWNlJTIwc2VhfGVufDF8MHx8fDE3OTEzODEzNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A wooden table and chairs on a terrace above the sea, waves breaking on the beach below" width="1600" height="1067" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="table__col">
        <h2 className="m-text-2 table__title" data-8b-motion="tide" data-8b-split="lines">Lunch is what the boats bring</h2>
        <p className="m-text-3">The kitchen writes the menu at ten, after the mole. Breakfast is long, dinner is late, and both keep the house's own time.</p>
        <ol className="table__menu" data-8b-items=":scope > li">
          <li>
            <span className="m-text-4">Breakfast · 7:30 to noon</span>
            <p className="m-text">Ricotta and figs, bread from Via del Forno, eggs however you ask, coffee until you stop.</p>
          </li>
          <li>
            <span className="m-text-4">Lunch · from 13:00</span>
            <p className="m-text">Two dishes from the morning's catch, a salad from the hill, bread for the oil.</p>
          </li>
          <li>
            <span className="m-text-4">Aperitivo · 18:30, roof</span>
            <p className="m-text">Cold white from the cellar, olives, courgette flowers fried to order.</p>
          </li>
          <li>
            <span className="m-text-4">Dinner · 20:30, the mole</span>
            <p className="m-text">Four courses, one sitting, eleven tables. Guests of the house first; the harbour may book what is left.</p>
          </li>
        </ol>
        <div className="table__pair">
          <div className="ph" data-8b-motion="aperture">
            <div className="ph__in">
              <img src="https://images.unsplash.com/photo-1773417461034-75e751de40ba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z3JpbGxlZCUyMGZpc2glMjBsdW5jaHxlbnwxfDB8fHwxNzkxMzgxMzQ5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A whole roasted fish with lemon slices, potatoes and grilled courgette" width="1600" height="1200" loading="lazy" />
            </div>
          </div>
          <div className="ph" data-8b-motion="aperture">
            <div className="ph__in">
              <img src="https://images.unsplash.com/photo-1790618785801-69c68c4d70e7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZXNwcmVzc28lMjBjdXAlMjBtb3JuaW5nJTIwbGlnaHR8ZW58MXwwfHx8MTc5MTM4MTM1MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="A cup of coffee and a small vase of daisies on a breakfast table" width="1600" height="899" loading="lazy" />
            </div>
          </div>
        </div>
        <blockquote className="table__quote">
          <p className="m-text-3">“I write the menu when I know what came in. Before ten, nobody can tell you what lunch is.”</p>
          <footer className="m-text-4">Rosa Calò, cook</footer>
        </blockquote>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Book a table on the mole</span>
        </a>
      </div>
    </section>
  );
}
