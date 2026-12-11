import type { CSSProperties } from 'react';

/** kiosk: "The kiosk": a hot chocolate feature tile with a price sticker, a chain of four round photos and a six-line price list (animation: scene:kiosk) */
export default function Kiosk() {
  return (
    <section id="kiosk" data-8b-section="kiosk" aria-labelledby="kiosk-title">
      <div className="ks-wrap u-wrap">
        <div className="ks-head">
          <h2 className="m-text-3" id="kiosk-title" data-8b-motion="rise" data-8b-enter="89.8%">The kiosk</h2>
          <p className="m-text-7" data-8b-motion="rise" data-8b-enter="90%">Hot chocolate counts as a food group here. Open from seven until the last swim, card or cash, and a cup of tea is always a pound.</p>
        </div>
        <article className="ks-feature m-surface-4">
          <div className="ks-feature__photo">
            <div className="m-photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1619460850384-e4efcc4f3fee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aG90JTIwY2hvY29sYXRlJTIwbXVnJTIwdG9wJTIwdmlld3xlbnwxfDB8fHwxNzkxNDU0NDI2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="800" height="534" alt="A mug of hot chocolate topped with marshmallows, seen from above" />
            </div>
            {" "}
            <span className="m-badge" data-8b-motion="stick" style={{ '--stick-rotate-to': "-9deg" } as CSSProperties}>£3.20</span>
            {" "}
            <svg className="m-spark ks-spark" viewBox="0 0 40 40" data-8b-motion="spark" aria-hidden="true" data-8b-enter="90%" data-8b-items=":scope > path">
              <path d="M20 3v9" pathLength="1" />
              <path d="M5 11l7 6" pathLength="1" />
              <path d="M35 11l-7 6" pathLength="1" />
            </svg>
          </div>
          <h3 className="m-text-4">Hot chocolate with the lot</h3>
          <p className="m-text">Whole milk, cream, marshmallows and a flake, in a mug big enough to warm both hands after a winter dip.</p>
        </article>
        <div className="ks-picks m-surface">
          <h3 className="m-text-4">Kiosk favourites</h3>
          <ul className="ks-chain" data-8b-items=":scope > li">
            <li>
              <span className="m-photo-2">
                <img loading="lazy" src="https://images.unsplash.com/photo-1647505794572-0a6d945d664d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHRvYXN0ZWQlMjBzYW5kd2ljaHxlbnwxfDB8fHwxNzkxNDU0NDI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" width="300" height="207" alt="A ham and cheese toastie cut in half" />
              </span>
            </li>
            <li>
              <span className="m-photo-2">
                <img loading="lazy" src="https://images.unsplash.com/photo-1683135801080-d276e9028a6a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aWNlJTIwbG9sbHl8ZW58MXwwfHx8MTc5MTQ1NDQyN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" width="300" height="200" alt="A peach and raspberry ice lolly against a blue sky" />
              </span>
            </li>
            <li>
              <span className="m-photo-2">
                <img loading="lazy" src="https://images.unsplash.com/photo-1587982704600-e5f79d652fe5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y29mZmVlJTIwY3VwJTIwZmxhdCUyMGxheXxlbnwxfDB8fHwxNzkxNDU0NDI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" width="300" height="200" alt="A flat white with leaf latte art" />
              </span>
            </li>
            <li>
              <span className="m-photo-2">
                <img loading="lazy" src="https://images.unsplash.com/photo-1633785587635-a5c1df91fa90?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2lubmFtb24lMjBidW58ZW58MXwwfHx8MTc5MTQ1NDQzMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" width="300" height="225" alt="Cinnamon buns on a white plate" />
              </span>
            </li>
          </ul>
          <ul className="ks-menu" data-8b-items=":scope > li">
            <li>
              <span className="m-text">Cheese and ham toastie</span>
              <span className="m-text-8">£5.50</span>
            </li>
            <li>
              <span className="m-text">Fruit ice lolly</span>
              <span className="m-text-8">£2.20</span>
            </li>
            <li>
              <span className="m-text">Flat white</span>
              <span className="m-text-8">£3.00</span>
            </li>
            <li>
              <span className="m-text">Cinnamon bun</span>
              <span className="m-text-8">£3.40</span>
            </li>
            <li>
              <span className="m-text">Chips in a cone</span>
              <span className="m-text-8">£3.00</span>
            </li>
            <li>
              <span className="m-text">Pot of tea</span>
              <span className="m-text-8">£1.00</span>
            </li>
          </ul>
          <p className="ks-note m-text-5">Oat milk at no extra cost. Ask at the hatch about allergens.</p>
        </div>
      </div>
    </section>
  );
}
