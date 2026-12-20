/** programme: a month of events as a list with dates, titles, notes and an entry badge, beside a heading, a lead and a photo */
export default function Programme() {
  return (
    <section id="programme" data-8b-section="programme" aria-labelledby="programme-title">
      <div className="prog__aside">
        <h2 className="m-text-2" id="programme-title" data-8b-motion="lift">What’s on in November</h2>
        <p className="prog__lead m-text" data-8b-motion="lift">Members come free, guests pay a fiver at the door. Everything happens on the ground floor unless it says roof.</p>
        <figure className="prog__photo m-leaf" data-8b-motion="leaf">
          <img src="https://images.unsplash.com/photo-1790725673687-e1641269f06c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dGFsayUyMGF1ZGllbmNlJTIwc21hbGwlMjByb29tfGVufDF8MHx8fDE3OTE0NjI1MTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A speaker at a lectern talking to people seated at tables" width="7008" height="4672" loading="lazy" />
        </figure>
      </div>
      <ol className="prog__list" data-8b-items="" data-8b-motion="pair">
        <li className="event">
          <p className="event__when m-text-3">
            <time dateTime="2026-11-02T08:30">Mon 2 Nov, 08:30</time>
          </p>
          <h3 className="event__title m-text-5">Breakfast at the long table</h3>
          <p className="event__note m-text">Porridge, pastries and twenty minutes of who’s new. Bring nothing but yourself.</p>
          <p className="event__tag">
            <span className="m-badge">Free for everyone</span>
          </p>
        </li>
        <li className="event">
          <p className="event__when m-text-3">
            <time dateTime="2026-11-05T18:00">Thu 5 Nov, 18:00</time>
          </p>
          <h3 className="event__title m-text-5">Show your work</h3>
          <p className="event__note m-text">Five members, five minutes each, one thing they made this year. Questions after, drinks during.</p>
          <p className="event__tag">
            <span className="m-badge">Members and guests</span>
          </p>
        </li>
        <li className="event">
          <p className="event__when m-text-3">
            <time dateTime="2026-11-11T12:30">Wed 11 Nov, 12:30</time>
          </p>
          <h3 className="event__title m-text-5">Book swap on the quiet floor</h3>
          <p className="event__note m-text">Leave one, take one, whisper about it. The only meeting the third floor allows.</p>
          <p className="event__tag">
            <span className="m-badge">Members</span>
          </p>
        </li>
        <li className="event">
          <p className="event__when m-text-3">
            <time dateTime="2026-11-17T18:30">Tue 17 Nov, 18:30</time>
          </p>
          <h3 className="event__title m-text-5">Tax return clinic</h3>
          <p className="event__note m-text">An accountant from the second floor answers freelancers’ questions before the January rush.</p>
          <p className="event__tag">
            <span className="m-badge">£5 for guests</span>
          </p>
        </li>
        <li className="event">
          <p className="event__when m-text-3">
            <time dateTime="2026-11-27T17:00">Fri 27 Nov, 17:00</time>
          </p>
          <h3 className="event__title m-text-5">Last drinks on the roof</h3>
          <p className="event__note m-text">The terrace closes for winter. Blankets provided, coats advised.</p>
          <p className="event__tag">
            <span className="m-badge">Members and guests</span>
          </p>
        </li>
      </ol>
    </section>
  );
}
