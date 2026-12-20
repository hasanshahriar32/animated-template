/** what-we-publish: side text plus four statements, each with a label and tags: fiction, essays, translation, poetry (animation: scene:reading) */
export default function Kinds() {
  return (
    <section id="kinds" data-8b-section="what-we-publish" aria-labelledby="kinds-title">
      <div className="kinds__side">
        <h2 className="m-text-6" id="kinds-title">What we publish</h2>
        <p className="m-text-5">Fiction, essays, translation and poetry, six books a year. Submissions open twice a year, in March and September; agents are welcome and never required.</p>
        {" "}
        <a className="m-link" href="#path">How a book gets made</a>
      </div>
      <ul className="kinds__list" data-8b-items="">
        <li className="kind">
          <p className="kind__label m-badge-2">Fiction</p>
          <p className="kind__text m-text-3" data-8b-split="words">Novels that trust the reader: quiet on the surface, enormous underneath and never in a hurry to explain themselves.</p>
          <ul className="kind__tags" data-8b-items="">
            <li className="m-badge">Literary fiction</li>
            <li className="m-badge">Debut novels</li>
            <li className="m-badge">Novellas</li>
          </ul>
        </li>
        <li className="kind">
          <p className="kind__label m-badge-2">Essays</p>
          <p className="kind__text m-text-3" data-8b-split="words">Essays that think out loud about work, cities, bodies and the small hours, written by people who were there.</p>
          <ul className="kind__tags" data-8b-items="">
            <li className="m-badge">Personal essay</li>
            <li className="m-badge">Reportage</li>
            <li className="m-badge">Nature writing</li>
          </ul>
        </li>
        <li className="kind">
          <p className="kind__label m-badge-2">Translation</p>
          <p className="kind__text m-text-3" data-8b-split="words">Books from languages English rarely hears, with the translator's name on the cover, where it belongs.</p>
          <ul className="kind__tags" data-8b-items="">
            <li className="m-badge">Finnish</li>
            <li className="m-badge">Catalan</li>
            <li className="m-badge">Yoruba</li>
            <li className="m-badge">Korean</li>
          </ul>
        </li>
        <li className="kind">
          <p className="kind__label m-badge-2">Poetry</p>
          <p className="kind__text m-text-3" data-8b-split="words">Poems in slim, sewn editions that fit a coat pocket and open flat on the bus home.</p>
          <ul className="kind__tags" data-8b-items="">
            <li className="m-badge">First collections</li>
            <li className="m-badge">Bilingual editions</li>
          </ul>
        </li>
      </ul>
    </section>
  );
}
