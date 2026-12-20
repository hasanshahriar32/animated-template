/** prices: one notched ticket with the price per kilo of each crop and a stub of visitor notes with a tilted stamp */
export default function Pass() {
  return (
    <section id="pass" data-8b-section="prices">
      <div className="pass__ticket m-ticket">
        <div className="pass__main">
          <h2 className="pass__title m-text-3">Free to walk in. Pay for what you pick.</h2>
          <p className="m-text-5">Weighed at the hut, priced by the kilo. Trays and punnets are free to borrow.</p>
          <ul className="pass__prices" data-8b-items="">
            <li className="pass__row">
              <span className="m-text-6">Strawberries</span>
              <span className="m-text-2">£6.80 a kilo</span>
              <span className="pass__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
            </li>
            <li className="pass__row">
              <span className="m-text-6">Raspberries</span>
              <span className="m-text-2">£11.50 a kilo</span>
              <span className="pass__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
            </li>
            <li className="pass__row">
              <span className="m-text-6">Cherries</span>
              <span className="m-text-2">£9.40 a kilo</span>
              <span className="pass__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
            </li>
            <li className="pass__row">
              <span className="m-text-6">Plums</span>
              <span className="m-text-2">£4.20 a kilo</span>
              <span className="pass__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
            </li>
            <li className="pass__row">
              <span className="m-text-6">Apples</span>
              <span className="m-text-2">£2.80 a kilo</span>
              <span className="pass__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
            </li>
            <li className="pass__row">
              <span className="m-text-6">Pumpkins</span>
              <span className="m-text-2">£2.50 to £9 each</span>
              <span className="pass__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
            </li>
          </ul>
        </div>
        <div className="pass__stub">
          <h3 className="m-text-2">Good to know</h3>
          <ul className="pass__notes">
            <li className="m-text">Dogs on leads are welcome in the orchards, but not in the strawberry field.</li>
            <li className="m-text">Card or cash at the weighing hut.</li>
            <li className="m-text">Firm grass paths in the low field suit wheelchairs and buggies.</li>
            <li className="m-text">Toilets and a baby change by the car park.</li>
          </ul>
          <p className="pass__stamp m-text-2" data-8b-motion="stamp" data-8b-enter="92%">Weighed at the hut</p>
        </div>
      </div>
    </section>
  );
}
