/** fixtures: five open competitions with dates, formats and entry fees beside a photo */
export default function Fixtures() {
  return (
    <section id="fixtures" data-8b-section="fixtures">
      <div className="fx-grid grid12 wrap">
        <h2 className="fx-label m-text-2">Open competitions</h2>
        <p className="fx-lead m-text-3" data-8b-motion="rise" data-8b-split="lines">Five days a year the course is set up for visitors to play alongside the members.</p>
        <figure className="fx-photo" data-8b-motion="unroll">
          <img src="https://images.unsplash.com/photo-1603637539051-02da4b1e4656?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z29sZmVycyUyMHdhbGtpbmclMjBmYWlyd2F5fGVufDF8MHx8fDE3OTE1NzExNDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" width="1600" height="1067" alt="Two groups of golfers and their trolleys out on a broad fairway on a sunny day" loading="lazy" />
        </figure>
        <ol className="fx-list" data-8b-items="" data-8b-motion="rule">
          <li>
            <p className="fx-date m-text-2">
              <time dateTime="2027-04-17">17 April</time>
            </p>
            <h3 className="m-text-5">Spring Open</h3>
            <p className="m-text-2">Individual stableford, men and women</p>
            <p className="fx-fee m-text-2">£35</p>
          </li>
          <li>
            <p className="fx-date m-text-2">
              <time dateTime="2027-05-22">22 May</time>
            </p>
            <h3 className="m-text-5">Links Foursomes</h3>
            <p className="m-text-2">Pairs, alternate shot, mixed welcome</p>
            <p className="fx-fee m-text-2">£70 a pair</p>
          </li>
          <li>
            <p className="fx-date m-text-2">
              <time dateTime="2027-07-05">5 – 11 July</time>
            </p>
            <h3 className="m-text-5">Open Week</h3>
            <p className="m-text-2">Seven days of competitions and a supper every night</p>
            <p className="fx-fee m-text-2">From £30</p>
          </li>
          <li>
            <p className="fx-date m-text-2">
              <time dateTime="2027-08-07">7 August</time>
            </p>
            <h3 className="m-text-5">Lifeboat Day</h3>
            <p className="m-text-2">Team scramble for the bay's lifeboat station</p>
            <p className="fx-fee m-text-2">£40</p>
          </li>
          <li>
            <p className="fx-date m-text-2">
              <time dateTime="2027-09-18">18 September</time>
            </p>
            <h3 className="m-text-5">Autumn Scramble</h3>
            <p className="m-text-2">Teams of four, any handicap, one best ball</p>
            <p className="fx-fee m-text-2">£120 a team</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
