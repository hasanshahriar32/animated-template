/** oncall: photo of a lit window, a weekly on-call rota table and an escalation ladder */
export default function Oncall() {
  return (
    <section className="oncall" id="oncall" data-8b-section="oncall" aria-labelledby="oncall-title">
      <div className="oc-grid u-wrap">
        <figure className="oc-photo">
          <img src="https://images.unsplash.com/photo-1774126512743-82eb03eadaf1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2l0eSUyMGF0JTIwbmlnaHQlMjB3aW5kb3d8ZW58MXwxfHx8MTc5MjYwOTQwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="One lit window in a dark apartment building at night" width="1600" height="2400" loading="lazy" decoding="async" />
        </figure>
        <div className="oc-body">
          <h2 className="m-text-2 oc-title" id="oncall-title">One person on call. <span className="m-text-2__dim">Everyone else asleep.</span></h2>
          <p className="m-text-4 oc-lead">A fair weekly rota, swaps from your phone, and an escalation ladder that only climbs when nobody answers.</p>
          <table className="oc-rota" data-8b-motion="grow">
            <caption className="u-sr">On-call rota for this week</caption>
            {" "}
            <thead>
              <tr>
                <th scope="col">
                  <span className="u-sr">Engineer</span>
                </th>
                <th className="m-text-3" scope="col">Mon</th>
                <th className="m-text-3" scope="col">Tue</th>
                <th className="m-text-3" scope="col">Wed</th>
                <th className="m-text-3" scope="col">Thu</th>
                <th className="m-text-3" scope="col">Fri</th>
                <th className="m-text-3" scope="col">Sat</th>
                <th className="m-text-3" scope="col">Sun</th>
              </tr>
            </thead>
            <tbody data-8b-items="">
              <tr>
                <th className="m-text-6" scope="row">Maya</th>
                <td colSpan={2}>
                  <span className="oc-bar" data-grow="">
                    <span className="u-sr">Monday 09:00 to Wednesday 09:00</span>
                  </span>
                </td>
                <td />
                <td />
                <td />
                <td />
                <td />
              </tr>
              <tr>
                <th className="m-text-6" scope="row">Jonas</th>
                <td />
                <td />
                <td colSpan={2}>
                  <span className="oc-bar" data-grow="">
                    <span className="u-sr">Wednesday 09:00 to Friday 09:00</span>
                  </span>
                </td>
                <td />
                <td />
                <td />
              </tr>
              <tr>
                <th className="m-text-6" scope="row">Priya</th>
                <td />
                <td />
                <td />
                <td />
                <td colSpan={2}>
                  <span className="oc-bar is-now m-text-3" data-grow="">Now<span className="u-sr">, Friday 09:00 to Sunday 09:00</span></span>
                </td>
                <td />
              </tr>
              <tr>
                <th className="m-text-6" scope="row">Tom</th>
                <td />
                <td />
                <td />
                <td />
                <td />
                <td />
                <td>
                  <span className="oc-bar" data-grow="">
                    <span className="u-sr">Sunday 09:00 to Monday 09:00</span>
                  </span>
                </td>
              </tr>
              <tr>
                <th className="m-text-6" scope="row">Ana</th>
                <td colSpan={7}>
                  <span className="oc-bar oc-bar--backup m-text-3" data-grow="">Backup all week</span>
                </td>
              </tr>
            </tbody>
          </table>
          <ol className="oc-ladder" data-8b-items="">
            <li data-8b-motion="scan">
              <span className="m-text-3 oc-ladder__at">0 min</span>
              <span className="m-text-6">Push and Slack to Priya</span>
            </li>
            <li data-8b-motion="scan">
              <span className="m-text-3 oc-ladder__at">5 min</span>
              <span className="m-text-6">SMS to Priya</span>
            </li>
            <li data-8b-motion="scan">
              <span className="m-text-3 oc-ladder__at">10 min</span>
              <span className="m-text-6">A phone call that keeps ringing</span>
            </li>
            <li data-8b-motion="scan">
              <span className="m-text-3 oc-ladder__at">15 min</span>
              <span className="m-text-6">Ana, this week’s backup</span>
            </li>
            <li data-8b-motion="scan">
              <span className="m-text-3 oc-ladder__at">25 min</span>
              <span className="m-text-6">The whole team</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
