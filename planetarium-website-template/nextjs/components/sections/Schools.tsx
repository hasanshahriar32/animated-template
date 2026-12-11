/** schools: a photo of pupils and the school offer in three age stages on a line */
export default function Schools() {
  return (
    <section id="schools" data-8b-section="schools" aria-labelledby="schools-title">
      <figure className="sc__photo" data-8b-motion="focus" data-8b-enter="87.9%">
        <img src="https://images.unsplash.com/photo-1763696118771-b1b35552bfc2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2hpbGRyZW4lMjBtdXNldW0lMjBsb29raW5nJTIwdXB8ZW58MXwwfHx8MTc5MTQ1NDMzMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1280&q=60" alt="Pupils leaning in to look closely at a glowing exhibit" width="1600" height="1065" loading="lazy" />
      </figure>
      <div className="sc__body">
        <h2 className="sc__title m-text-3" id="schools-title" data-8b-motion="spread"><span className="w">School</span> <span className="w">trips</span> <span className="w">to the edge</span></h2>
        <p className="sc__intro m-text-7" data-8b-motion="focus">Weekday mornings belong to schools. Every visit is matched to the age in the room, and teachers come free.</p>
        <div className="sc__rail">
          <span className="sc__line" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <ol className="sc__stages" data-8b-items=":scope > li">
            <li className="sc__stage">
              <h3 className="m-text-8">Ages 5 to 7</h3>
              <p className="m-text">Small Sky, then an hour with torches and balls working out why the Moon changes shape.</p>
              <p className="sc__meta m-text-5">90 minutes · £6 a pupil</p>
            </li>
            <li className="sc__stage">
              <h3 className="m-text-8">Ages 8 to 11</h3>
              <p className="m-text">The planets at true scale, ending with the class steering the dome to a world of its choosing.</p>
              <p className="sc__meta m-text-5">2 hours · £7 a pupil</p>
            </li>
            <li className="sc__stage">
              <h3 className="m-text-8">Ages 12 to 16</h3>
              <p className="m-text">How we measure what we cannot reach: parallax, spectra and the rooftop telescope when the sky allows.</p>
              <p className="sc__meta m-text-5">Half a day · £9 a pupil</p>
            </li>
          </ol>
        </div>
        <div>
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Plan a class visit</span>
          </a>
        </div>
      </div>
    </section>
  );
}
