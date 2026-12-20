/** workshops: deep green panel with a sticky text column and six workshop cards in two columns (animation: scene:workshops) */
export default function Workshops() {
  return (
    <section id="workshops" className="ws" data-8b-section="workshops">
      <div className="m-surface-2 ws__panel" data-8b-box="workshops-m1@section">
        <div className="ws__text">
          <h2 className="m-text-3">Learn It at the Potting <span className="m-mark" data-8b-motion="mark" data-8b-enter="82%">Bench</span>.</h2>
          <p className="m-text-6">Small classes in the old propagation house, taught by the growers who raise our stock. Tools, compost and tea are included, and you take home what you make.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Ask about a workshop</span>
            <svg className="m-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11m-4-4 4 4-4 4" />
            </svg>
          </a>
        </div>
        <div className="ws__cols">
          <ul className="ws__col ws__col--a" data-8b-items="" data-8b-fixed="3">
            <li className="ws__card">
              <figure className="m-photo ws__photo">
                <img alt="Hands holding a young bonsai in a shallow pot" loading="lazy" src="https://images.unsplash.com/photo-1646597356523-3e70aab094d2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Ym9uc2FpJTIwdHJpbW1pbmd8ZW58MXwyfHx8MTc5MTQ3NDc0N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="1200" height="1200" />
              </figure>
              <div className="ws__info">
                <p className="m-badge-2 ws__date">Sun 25 October</p>
                <h3 className="m-text-4">Bonsai: The First Cut</h3>
                <p className="m-text-5 ws__meta">3 hours · £58 · 4 places left</p>
              </div>
            </li>
            <li className="ws__card">
              <figure className="m-photo ws__photo">
                <img alt="Seedlings growing in pots along a sunny window sill" loading="lazy" src="https://images.unsplash.com/photo-1650223154483-ccdef5d0e19d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2VlZGxpbmclMjBzcHJvdXQlMjBzb2lsfGVufDF8MXx8fDE3OTE0NzQ2ODd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="1200" height="1800" />
              </figure>
              <div className="ws__info">
                <p className="m-badge-2 ws__date">Sat 14 November</p>
                <h3 className="m-text-4">Windowsill Vegetables</h3>
                <p className="m-text-5 ws__meta">2 hours · £28 · 12 places left</p>
              </div>
            </li>
            <li className="ws__card">
              <figure className="m-photo ws__photo">
                <img alt="A woman arranging bright cut flowers at a flower stall" loading="lazy" src="https://images.unsplash.com/photo-1782424186484-f76edaf34707?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Zmxvd2VyJTIwYXJyYW5naW5nJTIwd29ya3Nob3B8ZW58MXwyfHx8MTc5MTQ3NDc0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="1200" height="1200" />
              </figure>
              <div className="ws__info">
                <p className="m-badge-2 ws__date">Fri 4 December</p>
                <h3 className="m-text-4">Cut-Flower Arranging</h3>
                <p className="m-text-5 ws__meta">2 hours · £42 · 5 places left</p>
              </div>
            </li>
          </ul>
          <ul className="ws__col ws__col--b" data-8b-items="" data-8b-fixed="3">
            <li className="ws__card">
              <figure className="m-photo ws__photo">
                <img alt="Floral gardening gloves and orange-handled shears on a garden path" loading="lazy" src="https://images.unsplash.com/photo-1749112412574-c2b8a8346d5d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cHJ1bmluZyUyMHNoZWFycyUyMHJvc2VzfGVufDF8Mnx8fDE3OTE0NzQ3NDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="1200" height="1200" />
              </figure>
              <div className="ws__info">
                <p className="m-badge-2 ws__date">Sat 7 November</p>
                <h3 className="m-text-4">Pruning Roses Without Fear</h3>
                <p className="m-text-5 ws__meta">2 hours · £35 · 9 places left</p>
              </div>
            </li>
            <li className="ws__card">
              <figure className="m-photo ws__photo">
                <img alt="A wreath of dried flowers beside a roll of twine and scissors" loading="lazy" src="https://images.unsplash.com/photo-1603786996305-0121c6d210c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWFraW5nJTIwd3JlYXRoJTIwaGFuZHN8ZW58MXwyfHx8MTc5MTQ3NDc0NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="1200" height="1200" />
              </figure>
              <div className="ws__info">
                <p className="m-badge-2 ws__date">Sat 21 November</p>
                <h3 className="m-text-4">Dried-Flower Wreaths</h3>
                <p className="m-text-5 ws__meta">3 hours · £48 · 6 places left</p>
              </div>
            </li>
            <li className="ws__card">
              <figure className="m-photo ws__photo">
                <img alt="A hand pressing a seedling into dark soil" loading="lazy" src="https://images.unsplash.com/photo-1590036861335-aec371038e5e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hpbGQlMjBwbGFudGluZyUyMHNlZWRzfGVufDF8Mnx8fDE3OTE0NzQ3NDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="1200" height="1252" />
              </figure>
              <div className="ws__info">
                <p className="m-badge-2 ws__date">Saturdays in term</p>
                <h3 className="m-text-4">Little Growers' Sowing Club</h3>
                <p className="m-text-5 ws__meta">1 hour · £8 a child · ages 5 to 11</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
