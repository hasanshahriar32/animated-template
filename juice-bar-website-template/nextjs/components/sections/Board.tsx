/** board: today's board: nine numbered juices with ingredients and prices, read under a moving splash (animation: scene:board) */
export default function Board() {
  return (
    <section id="board" className="x-wrap" data-8b-section="board">
      <div className="b-head">
        <h2 className="m-text-2" data-8b-motion="ink">Today's board</h2>
        <div className="b-head__side">
          <p className="m-text">Nine juices, pressed at seven. Order by number at the counter, or ring ahead and we will have it waiting.</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">Ring ahead: 0131 000 0000</a>
        </div>
      </div>
      <div className="b-wrap" data-8b-box="b-wrap">
        <span className="b-lens" aria-hidden="true" />
        {" "}
        <span className="b-track" aria-hidden="true" data-8b-box="b-track@section" />
        {" "}
        <ol className="b-list" data-8b-items="">
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 01</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">Green door</h3>
            <p className="b-what m-text">Apple, celery, cucumber, mint</p>
            <span className="b-price m-text-4">£5.20</span>
          </li>
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 02</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">Blood run</h3>
            <p className="b-what m-text">Blood orange, carrot, ginger, lime</p>
            <span className="b-price m-text-4">£5.60</span>
          </li>
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 03</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">Beet street</h3>
            <p className="b-what m-text">Beetroot, apple, lemon, ginger</p>
            <span className="b-price m-text-4">£5.40</span>
          </li>
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 04</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">The pear</h3>
            <p className="b-what m-text">Pear, fennel, lemon</p>
            <span className="b-price m-text-4">£5.20</span>
          </li>
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 05</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">Kale yard</h3>
            <p className="b-what m-text">Kale, spinach, apple, lime</p>
            <span className="b-price m-text-4">£5.80</span>
          </li>
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 06</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">Pink light</h3>
            <p className="b-what m-text">Pink grapefruit, rosemary, apple</p>
            <span className="b-price m-text-4">£5.40</span>
          </li>
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 07</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">Sun trap</h3>
            <p className="b-what m-text">Carrot, turmeric, orange, black pepper</p>
            <span className="b-price m-text-4">£5.40</span>
          </li>
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 08</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">Cold snap</h3>
            <p className="b-what m-text">Pineapple, mint, lime</p>
            <span className="b-price m-text-4">£5.60</span>
          </li>
          <li className="b-row" data-8b-box="b-row">
            <span className="b-no m-text-3">No. 09</span>
            <h3 className="b-name m-text-2" data-8b-box="b-name">Forced</h3>
            <p className="b-what m-text">Yorkshire rhubarb, apple, vanilla</p>
            <span className="b-price m-text-4">£6.00</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
