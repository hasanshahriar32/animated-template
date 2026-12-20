/** crew: photo of a sweep on a roof beside a heading, three working rules and a link to the reviews */
export default function Crew() {
  return (
    <section id="crew" className="crew" data-8b-section="crew">
      <div className="wrap crew__grid">
        <figure className="m-frame crew__ph" data-8b-motion="veil" data-8b-enter="90%">
          <img src="https://images.unsplash.com/photo-1632759145351-1d592919f522?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cm9vZmVyJTIwd29ya2luZyUyMG9uJTIwcm9vZnxlbnwxfDB8fHwxNzkxNDc0NTc2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=950&amp;q=60" alt="A sweep standing on a roof by a brick chimney, a ladder leaning against the wall below" width="6240" height="4160" loading="lazy" />
        </figure>
        <div className="crew__copy">
          <h2 className="m-text-3 crew__title" data-8b-motion="rise" data-8b-enter="90%">Six sweeps and one rule: the hearth stays cleaner than we found it</h2>
          <ul className="crew__list" data-8b-items="" data-8b-motion="rise" data-8b-enter="90%">
            <li className="m-text crew__item"><strong className="m-text-4 crew__point">On time, in shoe covers.</strong> We give a two-hour window and text when we leave the job before yours.</li>
            <li className="m-text crew__item"><strong className="m-text-4 crew__point">No upselling at the door.</strong> Anything beyond the sweep is quoted in writing, with photos, and can wait for you to decide.</li>
            <li className="m-text crew__item"><strong className="m-text-4 crew__point">Trained, not just hired.</strong> Every sweep holds CSIA certification and spends a full season riding along before working alone.</li>
          </ul>
          {" "}
          <a className="m-link crew__link" href="#reviews">Read what customers say</a>
        </div>
      </div>
    </section>
  );
}
