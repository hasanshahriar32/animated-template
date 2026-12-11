/** selected matters: table of six recent matters: year, client, matter, outcome */
export default function Matters() {
  return (
    <section id="matters" className="matters" data-8b-section="selected matters">
      <div className="matters__head">
        <h2 className="m-text-3">Recent matters, told plainly.</h2>
        <p className="m-text-7">Clients described with their permission; outcomes as they stand in 2026.</p>
      </div>
      <table className="matters__table">
        <thead>
          <tr>
            <th className="m-text-4" scope="col">Year</th>
            <th className="m-text-4" scope="col">Client</th>
            <th className="m-text-4" scope="col">Matter</th>
            <th className="m-text-4" scope="col">Outcome</th>
          </tr>
        </thead>
        <tbody data-8b-items=":scope > tr">
          <tr data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > td">
            <td>2026</td>
            <td>Robotics manufacturer, Leeds</td>
            <td>£48m Series C led by a US growth fund, with a secondary sale for early staff</td>
            <td>Closed in nine weeks</td>
          </tr>
          <tr data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > td">
            <td>2025</td>
            <td>Family hotel group, Highlands</td>
            <td>Shareholder dispute between three generations of owners</td>
            <td>Settled by mediation, no hearing</td>
          </tr>
          <tr data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > td">
            <td>2025</td>
            <td>Software company, Dublin</td>
            <td>Restructure of a 140-person team across four countries</td>
            <td>No tribunal claims</td>
          </tr>
          <tr data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > td">
            <td>2024</td>
            <td>Logistics operator, Midlands</td>
            <td>Acquisition of six warehouse sites and their leases</td>
            <td>Completed on the agreed day</td>
          </tr>
          <tr data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > td">
            <td>2024</td>
            <td>Fintech founder, London</td>
            <td>Exit of a co-founder and a buy-back of her shares</td>
            <td>Agreed in one meeting</td>
          </tr>
          <tr data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > td">
            <td>2023</td>
            <td>Food producer, Fife</td>
            <td>£2.1m supply contract claim against a national retailer</td>
            <td>Recovered in full before trial</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
