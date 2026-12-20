/** fares: fixed fare table by pickup area and car type, with three notes and a link to ask for another fare */
export default function Fares() {
  return (
    <section id="fares" data-8b-section="fares">
      <div className="fa-intro">
        <h2 className="m-text-2" data-8b-motion="stepRise" data-8b-enter="90%">Fixed Fares, Quoted Before You Fly</h2>
        <p className="m-text-3" data-8b-motion="stepRise" data-8b-enter="90%">Each fare is the whole price to or from Melbourne Airport: tolls, the airport fee and the first hour of waiting included. No surge at 5 am, none on grand final day.</p>
        <ul className="fa-notes" data-8b-items="">
          <li className="m-text">
            <span className="fa-mark" data-8b-motion="markerPop" aria-hidden="true" data-8b-enter="92%" />
            <span>Avalon Airport: add $46 to any fare.</span>
          </li>
          <li className="m-text">
            <span className="fa-mark" data-8b-motion="markerPop" aria-hidden="true" data-8b-enter="92%" />
            <span>Child seats and boosters free, fitted before pickup.</span>
          </li>
          <li className="m-text">
            <span className="fa-mark" data-8b-motion="markerPop" aria-hidden="true" data-8b-enter="92%" />
            <span>Pay by card in the car, or on a monthly account.</span>
          </li>
        </ul>
        {" "}
        <a className="m-link-2" href="#contact">Ask for a fare from anywhere else</a>
      </div>
      <div className="fa-sheet" role="region" aria-label="Fare table" tabIndex={0}>
        <table className="fa-table">
          <caption className="u-sr">Fixed fares to or from Melbourne Airport by pickup area and car</caption>
          {" "}
          <thead>
            <tr>
              <th className="m-text-4" scope="col">Pickup area</th>
              <th className="m-text-4" scope="col">Sedan<span>1–4 people</span></th>
              <th className="m-text-4" scope="col">People mover<span>5–7 people</span></th>
              <th className="m-text-4" scope="col">Executive<span>1–3 people</span></th>
            </tr>
          </thead>
          <tbody data-8b-items="">
            <tr data-8b-motion="stepRise" data-8b-enter="90%">
              <th scope="row">CBD &amp; Docklands</th>
              <td>$72</td>
              <td>$96</td>
              <td>$128</td>
            </tr>
            <tr data-8b-motion="stepRise" data-8b-enter="90%">
              <th scope="row">Southbank &amp; St Kilda Road</th>
              <td>$76</td>
              <td>$99</td>
              <td>$134</td>
            </tr>
            <tr data-8b-motion="stepRise" data-8b-enter="90%">
              <th scope="row">Carlton &amp; Fitzroy</th>
              <td>$68</td>
              <td>$92</td>
              <td>$124</td>
            </tr>
            <tr data-8b-motion="stepRise" data-8b-enter="90%">
              <th scope="row">Brunswick &amp; Coburg</th>
              <td>$59</td>
              <td>$82</td>
              <td>$112</td>
            </tr>
            <tr data-8b-motion="stepRise" data-8b-enter="90%">
              <th scope="row">Richmond &amp; South Yarra</th>
              <td>$79</td>
              <td>$104</td>
              <td>$139</td>
            </tr>
            <tr data-8b-motion="stepRise" data-8b-enter="90%">
              <th scope="row">St Kilda &amp; Elwood</th>
              <td>$86</td>
              <td>$112</td>
              <td>$148</td>
            </tr>
            <tr data-8b-motion="stepRise" data-8b-enter="90%">
              <th scope="row">Footscray &amp; Williamstown</th>
              <td>$64</td>
              <td>$88</td>
              <td>$118</td>
            </tr>
            <tr data-8b-motion="stepRise" data-8b-enter="90%">
              <th scope="row">Box Hill &amp; Doncaster</th>
              <td>$98</td>
              <td>$126</td>
              <td>$164</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
