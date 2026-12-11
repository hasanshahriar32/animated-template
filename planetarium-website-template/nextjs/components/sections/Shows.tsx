/** shows: five shows as rows with a colour band, description, length and age, and time buttons */
export default function Shows() {
  return (
    <section id="shows" data-8b-section="shows" aria-labelledby="shows-title">
      <div className="sh__head">
        <h2 className="sh__title m-text-3" id="shows-title" data-8b-motion="spread"><span className="w">This</span> <span className="w">season’s</span> <span className="w">shows</span></h2>
        <p className="sh__intro m-text-7" data-8b-motion="focus">Five shows, all narrated live. Doors open twenty minutes before the start, and once the lights are down we keep them down.</p>
      </div>
      <ul className="sh__list" data-8b-items=":scope > li">
        <li className="sh__row">
          <span className="sh__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <span className="sh__band sh__band--1" aria-hidden="true" />
          {" "}
          <h3 className="sh__name m-text-8">Outward</h3>
          <p className="sh__about m-text">From tonight’s sky to the first galaxies in five stops.</p>
          <p className="sh__meta m-text-5">52 minutes · age 7 and up</p>
          <div className="sh__times" role="group" aria-label="Times for Outward">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">12:00</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">16:30</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">20:30</span>
            </a>
          </div>
        </li>
        <li className="sh__row">
          <span className="sh__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <span className="sh__band sh__band--2" aria-hidden="true" />
          {" "}
          <h3 className="sh__name m-text-8">Lights Out</h3>
          <p className="sh__about m-text">Tonight’s sky over the city with every streetlight off, and how to find it again on the way home.</p>
          <p className="sh__meta m-text-5">40 minutes · all ages</p>
          <div className="sh__times" role="group" aria-label="Times for Lights Out">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">14:00</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">19:00</span>
            </a>
          </div>
        </li>
        <li className="sh__row">
          <span className="sh__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <span className="sh__band sh__band--3" aria-hidden="true" />
          {" "}
          <h3 className="sh__name m-text-8">Small Sky</h3>
          <p className="sh__about m-text">A gentle first visit for the very young: the Moon, a few bright stars and a sunrise.</p>
          <p className="sh__meta m-text-5">25 minutes · age 3 to 6</p>
          <div className="sh__times" role="group" aria-label="Times for Small Sky">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">10:30</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">13:00</span>
            </a>
          </div>
        </li>
        <li className="sh__row">
          <span className="sh__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <span className="sh__band sh__band--4" aria-hidden="true" />
          {" "}
          <h3 className="sh__name m-text-8">The Long Night</h3>
          <p className="sh__about m-text">Six weeks of polar night in the high Arctic, with the aurora waiting at the end.</p>
          <p className="sh__meta m-text-5">45 minutes · age 10 and up</p>
          <div className="sh__times" role="group" aria-label="Times for The Long Night">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">15:00</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">21:45</span>
            </a>
          </div>
        </li>
        <li className="sh__row">
          <span className="sh__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
          {" "}
          <span className="sh__band sh__band--5" aria-hidden="true" />
          {" "}
          <h3 className="sh__name m-text-8">Totality 2027</h3>
          <p className="sh__about m-text">The eclipse of 2 August 2027, rehearsed second by second ten months early.</p>
          <p className="sh__meta m-text-5">35 minutes · age 8 and up</p>
          <div className="sh__times" role="group" aria-label="Times for Totality 2027">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">17:45</span>
            </a>
          </div>
        </li>
      </ul>
      <div className="sh__foot">
        <span className="sh__rule" data-8b-motion="trace" aria-hidden="true" data-8b-enter="90%" />
        {" "}
        <p className="m-text-5">Adults £14, under-16s £9, a family of four £40. Members watch every show free.</p>
      </div>
    </section>
  );
}
