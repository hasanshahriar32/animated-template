/** prizes: table of seven prizes with book, result and year */
export default function Prizes() {
  return (
    <section id="prizes" data-8b-section="prizes" aria-labelledby="prizes-title">
      <div className="prizes__head">
        <h2 className="m-text-2" id="prizes-title" data-8b-motion="rise" data-8b-split="lines">Shortlists and prizes</h2>
        <p className="prizes__lead" data-8b-motion="ink" data-8b-split="words">Small runs, long lives. Our writers and translators keep being noticed by people who read for a living.</p>
      </div>
      <table className="prizes__table">
        <thead>
          <tr>
            <th className="m-text-4" scope="col">Prize</th>
            <th className="m-text-4" scope="col">Book</th>
            <th className="m-text-4" scope="col">Result</th>
            <th className="m-text-4" scope="col">Year</th>
          </tr>
        </thead>
        <tbody data-8b-items="">
          <tr>
            <td className="prize__name">Northern Book Prize</td>
            <td>The Winter Orchard</td>
            <td>
              <span className="m-badge">Winner</span>
            </td>
            <td>2025</td>
          </tr>
          <tr>
            <td className="prize__name">Translated Fiction Award</td>
            <td>Salt Lines</td>
            <td>
              <span className="m-badge">Shortlisted</span>
            </td>
            <td>2025</td>
          </tr>
          <tr>
            <td className="prize__name">Small Press of the Year, North</td>
            <td>Octavo</td>
            <td>
              <span className="m-badge">Winner</span>
            </td>
            <td>2024</td>
          </tr>
          <tr>
            <td className="prize__name">First Collection Prize</td>
            <td>Lamp, Hook, River</td>
            <td>
              <span className="m-badge">Shortlisted</span>
            </td>
            <td>2024</td>
          </tr>
          <tr>
            <td className="prize__name">Essay Prize of the Year</td>
            <td>The Overnight</td>
            <td>
              <span className="m-badge">Longlisted</span>
            </td>
            <td>2023</td>
          </tr>
          <tr>
            <td className="prize__name">Debut Fiction Award</td>
            <td>Low Tide Houses</td>
            <td>
              <span className="m-badge">Winner</span>
            </td>
            <td>2022</td>
          </tr>
          <tr>
            <td className="prize__name">Nordic Translation Prize</td>
            <td>Snow Hours</td>
            <td>
              <span className="m-badge">Shortlisted</span>
            </td>
            <td>2021</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
