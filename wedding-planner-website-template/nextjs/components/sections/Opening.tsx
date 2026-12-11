/** opening: orange colour field with the h1, a booking button, a tall couple photo and three facts (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" className="opening" data-8b-section="opening" aria-label="Aubade, garden wedding planners">
      <div className="opening__second l-grid">
        <div className="opening__flood" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="opening__statement">
          <h1 className="m-text-6" data-flood-rise="">Two planners, eighteen weddings a year, and every one of them started before the sun was up.</h1>
          <p className="m-text" data-flood-rise="">We plan garden, orchard and glasshouse weddings around Bath. Not a package and not a mood board: a day built from the season you marry in, the people you love and a proper plan for the rain.</p>
          <div className="rw-cta" data-flood-rise="">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Tell us your date</span>
            </a>
            <a className="m-link" href="#planning">
              <span className="m-link__label">How we plan</span>
              <svg className="m-link__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
        <figure className="opening__column">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1775126964899-ae7b573d77e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YnJpZGUlMjBhbmQlMjBncm9vbXxlbnwxfDF8fHwxNzkxNDA3ODIzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60" alt="A bride lifting her veil as she walks across a garden lawn with the groom" width="3934" height="5245" />
        </figure>
        <ul className="opening__facts">
          <li data-flood-rise="">
            <h3 className="m-text-5">Gardens, orchards, glasshouses</h3>
            <p className="m-text-2">Within ninety minutes of Bath, from walled kitchen gardens to old Victorian glass.</p>
          </li>
          <li data-flood-rise="">
            <h3 className="m-text-5">One planner from the first call</h3>
            <p className="m-text-2">Nell or Theo, start to finish. Nobody hands you over to a coordinator.</p>
          </li>
          <li data-flood-rise="">
            <h3 className="m-text-5">Up at five on the day</h3>
            <p className="m-text-2">Flowers in, chairs out and coffee on before you have woken up.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
