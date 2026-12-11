/** smash: dark griddle section: a full-bleed photo squeezed into a strip and the five cooking moves (animation: scene:smash) */
export default function Smash() {
  return (
    <section id="smash" className="sm" data-8b-section="smash" aria-labelledby="smash-title">
      <div className="sm-stage">
        <div className="sm-head">
          <h2 id="smash-title" className="m-text-2">Five moves, one griddle.</h2>
          <p className="m-text-3">The whole method fits on the back of an order ticket. We still argue about it every morning.</p>
        </div>
        <figure className="sm-photo">
          <img src="https://images.unsplash.com/photo-1561701633-7ae8faae7ea7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNoZWVzZWJ1cmdlciUyMGNsb3NlJTIwdXB8ZW58MXwyfHx8MTc5MTU3MDQ5Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1280&q=60" alt="A gloved hand sets a cheese-topped patty on a bun at a steel griddle" width="1600" height="1600" loading="lazy" />
        </figure>
        <ol className="sm-moves" data-8b-items=":scope > li">
          <li className="sm-move">
            <span className="m-text-6 sm-move__n">1</span>
            <h3 className="m-text-4">Roll</h3>
            <p className="m-text-5">Seventy grams of chuck and brisket, rolled loose. No salt until it lands.</p>
          </li>
          <li className="sm-move">
            <span className="m-text-6 sm-move__n">2</span>
            <h3 className="m-text-4">Smash</h3>
            <p className="m-text-5">Pressed flat on hot steel until the whole underside touches the griddle.</p>
          </li>
          <li className="sm-move">
            <span className="m-text-6 sm-move__n">3</span>
            <h3 className="m-text-4">Scrape</h3>
            <p className="m-text-5">Flipped with a sharp scraper so the crust comes with it, not left behind.</p>
          </li>
          <li className="sm-move">
            <span className="m-text-6 sm-move__n">4</span>
            <h3 className="m-text-4">Melt</h3>
            <p className="m-text-5">American cheese on and a steel dome over it for twenty seconds.</p>
          </li>
          <li className="sm-move">
            <span className="m-text-6 sm-move__n">5</span>
            <h3 className="m-text-4">Stack</h3>
            <p className="m-text-5">Steamed bun, sauce, pickles, patty, then a sheet of check paper.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
