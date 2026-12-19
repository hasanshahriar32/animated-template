/** library-of-things: twelve lendable objects as tiles in three staggered columns, with a sticky text column (animation: scene:things) */
export default function Things() {
  return (
    <section id="things" data-8b-section="library-of-things" aria-labelledby="things-title">
      <div className="l-grid">
        <div className="th-head">
          <h2 className="m-text-2" id="things-title">Borrow <span className="m-mark" data-8b-motion="mark">more than books</span>.</h2>
          <p className="m-text">The Library of Things lends 1,400 objects you need twice a year and should not have to buy. Reserve online, collect at any branch, bring it back clean.</p>
          {" "}
          <a className="m-btn" href="#join">
            <span className="m-btn__label">Reserve with your card</span>
            <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
        <div className="th-cols">
          <ul className="th-col" data-8b-items="">
            <li className="th-tile th-tile--photo m-surface">
              <div className="th-tile__img">
                <img src="https://images.unsplash.com/photo-1619470148699-ce3476e0e1f0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2V3aW5nJTIwbWFjaGluZXxlbnwxfDJ8fHwxNzkxNDYyNzM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" alt="Close-up of a sewing machine needle and presser foot" width="3621" height="3621" loading="lazy" />
              </div>
              <div className="th-tile__text">
                <span className="m-text-3">Sewing machines</span>
                <span className="m-text-4">3 weeks, threads and a lesson</span>
              </div>
            </li>
            <li className="th-tile m-surface">
              <span className="m-text-3">Laptops</span>
              <span className="m-text-4">2 weeks, charger in the bag</span>
            </li>
            <li className="th-tile m-surface">
              <span className="m-text-3">Telescopes</span>
              <span className="m-text-4">1 week, with a clear-sky guide</span>
            </li>
            <li className="th-tile m-surface">
              <span className="m-text-3">Board games</span>
              <span className="m-text-4">3 weeks, every piece counted</span>
            </li>
          </ul>
          <ul className="th-col" data-8b-items="">
            <li className="th-tile m-surface">
              <span className="m-text-3">Ukuleles</span>
              <span className="m-text-4">4 weeks, with a beginner’s book</span>
            </li>
            <li className="th-tile th-tile--photo m-surface">
              <div className="th-tile__img">
                <img src="https://images.unsplash.com/photo-1624729946372-a655fdb2d8aa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmVjb3JkJTIwcGxheWVyJTIwdmlueWx8ZW58MXwyfHx8MTc5MTQ2Mjc0Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" alt="A white turntable with a record on it beside a small speaker" width="4160" height="4160" loading="lazy" />
              </div>
              <div className="th-tile__text">
                <span className="m-text-3">Record players</span>
                <span className="m-text-4">2 weeks, speakers included</span>
              </div>
            </li>
            <li className="th-tile m-surface">
              <span className="m-text-3">Museum passes</span>
              <span className="m-text-4">A family of four, one day</span>
            </li>
            <li className="th-tile m-surface">
              <span className="m-text-3">Camping stoves</span>
              <span className="m-text-4">1 week, bring your own gas</span>
            </li>
          </ul>
          <ul className="th-col" data-8b-items="">
            <li className="th-tile m-surface">
              <span className="m-text-3">Seed library</span>
              <span className="m-text-4">Take a packet, bring seeds back</span>
            </li>
            <li className="th-tile m-surface">
              <span className="m-text-3">Projectors</span>
              <span className="m-text-4">1 week, screen and cables</span>
            </li>
            <li className="th-tile th-tile--photo m-surface">
              <div className="th-tile__img">
                <img src="https://images.unsplash.com/photo-1626964742942-38b525e0ce9c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y29yZGxlc3MlMjBkcmlsbCUyMHRvb2xzfGVufDF8Mnx8fDE3OTE0NjI3NDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" alt="A man drilling into a wooden door frame with a cordless drill" width="3575" height="3575" loading="lazy" />
              </div>
              <div className="th-tile__text">
                <span className="m-text-3">Power drills</span>
                <span className="m-text-4">1 week, bits and a stud finder</span>
              </div>
            </li>
            <li className="th-tile m-surface">
              <span className="m-text-3">Cake tins</span>
              <span className="m-text-4">34 shapes, from hearts to trains</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
