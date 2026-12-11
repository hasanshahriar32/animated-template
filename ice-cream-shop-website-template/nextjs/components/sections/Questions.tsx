/** questions: three big questions from the counter, each with a highlighted phrase that grows into a colour card holding the answer and a photo (animation: scene:peel) */
export default function Questions() {
  return (
    <section id="questions" data-8b-section="questions" className="questions">
      <div className="questions__list" data-8b-items=":scope > .q" data-8b-fixed="3">
        <article className="q q--1">
          <div className="q__card" aria-hidden="true" />
          <p className="m-text-3">Asked on every hot Saturday:</p>
          <h2 className="m-text-2 q__title">Will it survive <span className="m-hl q__phrase">the walk home</span>?</h2>
          <div className="q__answer">
            <p className="m-text">Pints leave in a lined paper bag that keeps them firm for forty minutes. Going further? Ask for a block of dry ice at the till. It’s free, and it fizzes.</p>
            <div className="q__photo m-photo">
              <img src="https://images.unsplash.com/photo-1686948927872-af1042ff16dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aWNlJTIwY3JlYW0lMjBwaW50JTIwY29udGFpbmVyfGVufDF8MXx8fDE3OTE0NDAxMzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=460&q=60" alt="A paper cup of ice cream with a wooden spoon in it" width="800" height="600" loading="lazy" />
            </div>
          </div>
        </article>
        <article className="q q--2">
          <div className="q__card" aria-hidden="true" />
          <p className="m-text-3">Asked by a very polite eight-year-old:</p>
          <h2 className="m-text-2 q__title">Is there one for my <span className="m-hl-2 q__phrase">dairy‑free</span> friend?</h2>
          <div className="q__answer">
            <p className="m-text">Always at least four. Our sorbets are fruit, sugar and water, nothing else, and the oat-milk chocolate runs on its own churn on Tuesdays and Fridays so nothing crosses over.</p>
            <div className="q__photo m-photo">
              <img src="https://images.unsplash.com/photo-1663904458920-f153c162fa79?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFuZ28lMjBzb3JiZXR8ZW58MXwxfHx8MTc5MTQ0MDA2N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=460&q=60" alt="Mango sorbet scoops in a white bowl" width="800" height="600" loading="lazy" />
            </div>
          </div>
        </article>
        <article className="q q--3">
          <div className="q__card" aria-hidden="true" />
          <p className="m-text-3">Asked every week in May:</p>
          <h2 className="m-text-2 q__title">Can we bring <span className="m-hl-3 q__phrase">the whole birthday</span>?</h2>
          <div className="q__answer">
            <p className="m-text">Up to twenty of you on weekday afternoons. Everyone gets a tasting flight of six, and the birthday person names a scoop for the board. Book a week ahead, <a className="m-link" href="#visit">right here</a>.</p>
            <div className="q__photo m-photo">
              <img src="https://images.unsplash.com/photo-1652550118215-16a41e067804?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMGVhdGluZyUyMGljZSUyMGNyZWFtfGVufDF8MHx8fDE3OTE0NDAxMzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=460&q=60" alt="Two friends laughing over their ice creams in the street" width="800" height="600" loading="lazy" />
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
