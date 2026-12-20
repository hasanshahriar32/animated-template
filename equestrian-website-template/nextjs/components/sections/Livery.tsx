/** livery: table comparing three livery packages across seven rows, with a reading band that moves down the rows (animation: scene:livery) */
export default function Livery() {
  return (
    <section id="livery" data-8b-section="livery" aria-labelledby="livery-title">
      <div className="lv__head">
        <h2 className="m-text-3" id="livery-title" data-8b-motion="rise">Stabling for Your Own Horse</h2>
        <p className="m-text-4 lv__lead" data-8b-motion="rise">Twelve liveries share the yard with the school horses: the same feed, the same farrier and the same gate to the beach.</p>
      </div>
      <div className="lv__wrap">
        <table className="lv__table">
          <caption className="sr-only">Livery packages compared</caption>
          {" "}
          <thead>
            <tr>
              <td className="lv__corner" />
              <th scope="col" className="m-text-5">Full livery</th>
              <th scope="col" className="m-text-5">Part livery</th>
              <th scope="col" className="m-text-5">Grass livery</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Stable</th>
              <td>Box with rubber matting</td>
              <td>Box with rubber matting</td>
              <td>Field shelter</td>
            </tr>
            <tr>
              <th scope="row">Turnout</th>
              <td>Daily, all year</td>
              <td>Daily, all year</td>
              <td>Out all year</td>
            </tr>
            <tr>
              <th scope="row">Hay and hard feed</th>
              <td>Included</td>
              <td>Hay included</td>
              <td>Hay in winter</td>
            </tr>
            <tr>
              <th scope="row">Mucking out</th>
              <td>Every day</td>
              <td>Weekdays</td>
              <td>Not included</td>
            </tr>
            <tr>
              <th scope="row">Exercise</th>
              <td>Five rides a week</td>
              <td>Two rides a week</td>
              <td>Not included</td>
            </tr>
            <tr>
              <th scope="row">Arena and beach</th>
              <td>Both</td>
              <td>Both</td>
              <td>Arena only</td>
            </tr>
            <tr className="lv__price">
              <th scope="row">Per week</th>
              <td>£265</td>
              <td>£170</td>
              <td>£85</td>
            </tr>
          </tbody>
        </table>
        {" "}
        <span className="lv__band" aria-hidden="true" />
      </div>
      {" "}
      <a className="m-btn-3 lv__cta" href="#contact">
        <span className="m-btn-3__label">Ask about a space</span>
      </a>
    </section>
  );
}
