/** passes: three pass cards: day, week and student, each with price, included items and a buy button */
export default function Passes() {
  return (
    <section id="passes" data-8b-section="passes">
      <div className="passes__head l-wrap l-head">
        <h2 className="m-text-3">Take a seat, or stand</h2>
        <p className="m-text">Half of every front row and all the standing room are sold to the public. Passes go on sale on 2 February at noon; the front-row seats of each show are drawn by ballot among pass holders.</p>
      </div>
      <div className="passes__row l-wrap" data-8b-items="">
        <article className="pass m-surface" data-ground="light" data-8b-motion="card" data-8b-enter="90%">
          <div className="pass__top">
            <h3 className="m-text-6">Day pass</h3>
            <p className="m-text-6">€28</p>
          </div>
          <p className="m-text-5">One day of your choice</p>
          <ul className="pass__list m-text-4">
            <li>Standing room at every show that day</li>
            <li>Showrooms, talks and fittings</li>
            <li>One entry in the front-row ballot</li>
            <li>Water taxi between the venues</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Buy a day pass</span>
          </a>
        </article>
        <article className="pass m-surface" data-ground="light" data-8b-motion="card" data-8b-enter="90%">
          <div className="pass__top">
            <h3 className="m-text-6">Week pass</h3>
            <p className="m-text-6">€120</p>
          </div>
          <p className="m-text-5">All seven days, 8–14 March</p>
          <ul className="pass__list m-text-4">
            <li>Standing room at all forty-one shows</li>
            <li>One ballot entry for every day</li>
            <li>Early entry to the Sunday sample sale</li>
            <li>Water taxi and night market all week</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Buy a week pass</span>
          </a>
        </article>
        <article className="pass m-surface" data-ground="light" data-8b-motion="card" data-8b-enter="90%">
          <div className="pass__top">
            <h3 className="m-text-6">Student pass</h3>
            <p className="m-text-6">€12</p>
          </div>
          <p className="m-text-5">Any one day, with a student card</p>
          <ul className="pass__list m-text-4">
            <li>Standing room at every show that day</li>
            <li>Graduate Friday portfolio reviews</li>
            <li>One entry in the front-row ballot</li>
            <li>Water taxi between the venues</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Buy a student pass</span>
          </a>
        </article>
      </div>
    </section>
  );
}
