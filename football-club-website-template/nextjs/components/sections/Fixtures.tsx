/** fixtures: this weekend's fixtures table: team, opponent, kick-off, ground */
export default function Fixtures() {
  return (
    <section id="fixtures" data-8b-section="fixtures" aria-labelledby="fixtures-title">
      <div className="fixtures__head">
        <h2 className="m-text-2" id="fixtures-title" data-8b-motion="shift"><span className="line">This</span> <span className="line">weekend</span></h2>
        <p className="m-text fixtures__intro">Saturday 11 and Sunday 12 October. Home games are at the Kilnfield on Example Lane; away grounds are listed in the league app.</p>
      </div>
      <div className="fixtures__wrap" data-8b-motion="rise" data-8b-enter="92%">
        <table className="fixtures__table m-text">
          <caption className="visually-hidden">Fixtures for the weekend of 11 and 12 October</caption>
          {" "}
          <thead className="m-text-6">
            <tr>
              <th scope="col">Team</th>
              <th scope="col">Opponent</th>
              <th scope="col">Kick-off</th>
              <th scope="col">Ground</th>
            </tr>
          </thead>
          <tbody data-8b-items=":scope > tr">
            <tr>
              <th scope="row" className="m-text-3">Under 9 Reds</th>
              <td>Stanningley Wasps</td>
              <td>
                <time dateTime="2026-10-11T09:00">Sat 9:00</time>
              </td>
              <td>Home, pitch 2</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-3">Under 10 Blues</th>
              <td>Gotts Park Rangers</td>
              <td>
                <time dateTime="2026-10-11T09:00">Sat 9:00</time>
              </td>
              <td>Away</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-3">Under 11 Girls</th>
              <td>Wyther Vale</td>
              <td>
                <time dateTime="2026-10-11T10:30">Sat 10:30</time>
              </td>
              <td>Home, pitch 1</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-3">Under 12 Reds</th>
              <td>Tong Road Athletic</td>
              <td>
                <time dateTime="2026-10-11T10:30">Sat 10:30</time>
              </td>
              <td>Home, pitch 3</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-3">Under 13</th>
              <td>Raynville Juniors</td>
              <td>
                <time dateTime="2026-10-11T12:00">Sat 12:00</time>
              </td>
              <td>Away</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-3">Under 14 Girls</th>
              <td>Hollin Park</td>
              <td>
                <time dateTime="2026-10-12T10:00">Sun 10:00</time>
              </td>
              <td>Home, pitch 1</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-3">Under 16</th>
              <td>Bell Lane Saints</td>
              <td>
                <time dateTime="2026-10-12T11:00">Sun 11:00</time>
              </td>
              <td>Home, pitch 1</td>
            </tr>
            <tr>
              <th scope="row" className="m-text-3">Under 18</th>
              <td>Upper Wortley</td>
              <td>
                <time dateTime="2026-10-12T13:00">Sun 13:00</time>
              </td>
              <td>Away</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
