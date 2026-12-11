import type { CSSProperties } from 'react';

/** prices: price table of four bikes by hour, half day, day and week, and a monthly pass card */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>Prices</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Helmet, lock, lights and pannier are always included. Damage cover comes with every hire, with a £50 excess.</p>
        </div>
      </header>
      <div className="prices__body l-wrap">
        <table className="prices__table" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
          <caption className="sr">Hire prices by bike and length of hire</caption>
          {" "}
          <thead>
            <tr>
              <th className="m-text-4" scope="col">Bike</th>
              <th className="m-text-4" scope="col">1 hour</th>
              <th className="m-text-4" scope="col">Half day</th>
              <th className="m-text-4" scope="col">Day</th>
              <th className="m-text-4" scope="col">Week</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th className="m-text-6" scope="row">Town</th>
              <td className="m-text-5">£9</td>
              <td className="m-text-5">£22</td>
              <td className="m-text-5">£32</td>
              <td className="m-text-5">£120</td>
            </tr>
            <tr>
              <th className="m-text-6" scope="row">Pocket</th>
              <td className="m-text-5">£11</td>
              <td className="m-text-5">£26</td>
              <td className="m-text-5">£38</td>
              <td className="m-text-5">£140</td>
            </tr>
            <tr>
              <th className="m-text-6" scope="row">Climber</th>
              <td className="m-text-5">£14</td>
              <td className="m-text-5">£34</td>
              <td className="m-text-5">£48</td>
              <td className="m-text-5">£180</td>
            </tr>
            <tr>
              <th className="m-text-6" scope="row">Hauler</th>
              <td className="m-text-5">£16</td>
              <td className="m-text-5">£38</td>
              <td className="m-text-5">£54</td>
              <td className="m-text-5">£195</td>
            </tr>
          </tbody>
        </table>
        <div className="prices__pass" data-8b-motion="rise" style={{ '--rise-delay': "0.08s" } as CSSProperties} data-8b-enter="90%">
          <p className="m-text-6">Monthly pass</p>
          <p className="m-text">A Town bike whenever you want it, collected and returned at any stand, battery swaps included: £79 a month, cancel any time.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Ask about a pass</span>
          </a>
        </div>
      </div>
    </section>
  );
}
