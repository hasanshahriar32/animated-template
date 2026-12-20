/** rules: five house rules as large two-tone statements beside a sticky heading */
export default function Rules() {
  return (
    <section id="rules" className="l-cut" data-8b-section="rules">
      <div className="l-wrap l-grid">
        <div className="rules__aside">
          <h2 className="m-text-3" data-8b-motion="rise">
            <span>Bench rules</span>
          </h2>
          <p className="m-text">Pinned above every bench since 1987. They are the reason people bring us their children’s watches.</p>
        </div>
        <ul className="rules__list" data-8b-items="">
          <li className="rules__item">
            <p className="m-text-4" data-8b-motion="lightWords" data-8b-split="words"><span>We don’t polish history away.</span> <span className="m-tone">Cases are refinished only if you ask, and original edges stay sharp.</span></p>
          </li>
          <li className="rules__item">
            <p className="m-text-4" data-8b-motion="lightWords" data-8b-split="words"><span>Every old part comes back to you.</span> <span className="m-tone">Worn springs and wheels return in a labelled bag beside the watch.</span></p>
          </li>
          <li className="rules__item">
            <p className="m-text-4" data-8b-motion="lightWords" data-8b-split="words"><span>One watchmaker, start to finish.</span> <span className="m-tone">The person who quotes your watch opens it, services it and times it.</span></p>
          </li>
          <li className="rules__item">
            <p className="m-text-4" data-8b-motion="lightWords" data-8b-split="words"><span>A fixed price before we start.</span> <span className="m-tone">If we find more inside, we call before we touch it.</span></p>
          </li>
          <li className="rules__item">
            <p className="m-text-4" data-8b-motion="lightWords" data-8b-split="words"><span>Nothing leaves before 72 hours.</span> <span className="m-tone">Timed in six positions, worn on a winder, then checked again.</span></p>
          </li>
        </ul>
      </div>
    </section>
  );
}
