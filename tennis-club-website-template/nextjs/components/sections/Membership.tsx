import type { CSSProperties } from 'react';

/** membership: five membership rows with who each is for, what it includes and the yearly price */
export default function Membership() {
  return (
    <section id="membership" data-8b-section="membership" aria-labelledby="membership-title">
      <div className="l-head">
        <h2 className="m-text-2" id="membership-title">Membership</h2>
        <p className="m-text">One year, paid at once or monthly at no extra cost. Every membership includes court booking, the ladder and the kiln house.</p>
      </div>
      <ul className="ms-list" data-8b-items="">
        <li className="ms-row" data-8b-motion="rally" style={{ '--rally-translate-x-from': "70px" } as CSSProperties} data-8b-enter="90%">
          <span className="ms-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
          <h3 className="m-text-5">Full adult</h3>
          <p className="ms-who m-text">18 and over, any court, any day</p>
          <p className="ms-has m-text">Leagues, ladder and six guest passes</p>
          <p className="ms-price m-text-5">£420 <small>a year</small></p>
        </li>
        <li className="ms-row" data-8b-motion="rally" style={{ '--rally-translate-x-from': "-70px" } as CSSProperties} data-8b-enter="90%">
          <span className="ms-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
          <h3 className="m-text-5">Off-peak</h3>
          <p className="ms-who m-text">Weekdays before 17:00, weekends after 14:00</p>
          <p className="ms-has m-text">Ladder and Friday social nights</p>
          <p className="ms-price m-text-5">£260 <small>a year</small></p>
        </li>
        <li className="ms-row" data-8b-motion="rally" style={{ '--rally-translate-x-from': "70px" } as CSSProperties} data-8b-enter="90%">
          <span className="ms-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
          <h3 className="m-text-5">Junior</h3>
          <p className="ms-who m-text">Ages 5 to 17</p>
          <p className="ms-has m-text">Saturday squad, the wall and one lesson a term</p>
          <p className="ms-price m-text-5">£95 <small>a year</small></p>
        </li>
        <li className="ms-row" data-8b-motion="rally" style={{ '--rally-translate-x-from': "-70px" } as CSSProperties} data-8b-enter="90%">
          <span className="ms-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
          <h3 className="m-text-5">Family</h3>
          <p className="ms-who m-text">Two adults and their juniors</p>
          <p className="ms-has m-text">Everything in Full adult and Junior</p>
          <p className="ms-price m-text-5">£890 <small>a year</small></p>
        </li>
        <li className="ms-row" data-8b-motion="rally" style={{ '--rally-translate-x-from': "70px" } as CSSProperties} data-8b-enter="90%">
          <span className="ms-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
          <h3 className="m-text-5">Winter</h3>
          <p className="ms-who m-text">November to February, Drying Shed only</p>
          <p className="ms-has m-text">Booking fourteen days ahead</p>
          <p className="ms-price m-text-5">£150 <small>a season</small></p>
        </li>
      </ul>
      <div className="ms-foot">
        <p className="m-text">No joining fee in April. Full adult places have a short waiting list from May to July; the others are open all year.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Ask about joining</span>
        </a>
      </div>
    </section>
  );
}
