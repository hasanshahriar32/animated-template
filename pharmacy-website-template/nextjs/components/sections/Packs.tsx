/** weekly-packs: first screen: headline about weekly packs, a paragraph, a button, a link, a photo of pill boxes and an example week grid (animation: scene:packs) */
export default function Packs() {
  return (
    <section id="packs" className="l-folder" data-8b-section="weekly-packs" data-tab="1">
      <div className="packs m-surface">
        <div className="packs__intro">
          <h1 className="m-text-3 packs__title" id="opening-title">Sealed by the week, sorted by the hour</h1>
          <p className="m-text">On four or more medicines? We pack them a week at a time: every pocket labelled with the day and the hour, checked by a second pharmacist, sealed. Free, and one less thing to count at the kitchen table.</p>
          <div className="packs__actions">
            <a className="m-btn" href="#order">
              <span className="m-btn__label">Order a repeat</span>
            </a>
            <a className="m-link" href="#order">Ask about weekly packs</a>
          </div>
          <figure className="m-photo packs__photo" data-8b-motion="tabopen">
            <img fetchPriority="high" src="https://images.unsplash.com/photo-1655913197738-6a96ae5e9664?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWVkaWNpbmUlMjBib3hlc3xlbnwxfDF8fHwxNzkxNDA1MTk3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="Blue weekly pill boxes marked by day, open over capsules on a pink tray" width="1600" height="2400" />
          </figure>
        </div>
        <div className="packs__week">
          <table className="packs__table">
            <caption className="m-text-5">An example week: tablets in each pocket</caption>
            {" "}
            <thead>
              <tr>
                <td />
                <th scope="col" className="m-text-6">Mon</th>
                <th scope="col" className="m-text-6">Tue</th>
                <th scope="col" className="m-text-6">Wed</th>
                <th scope="col" className="m-text-6">Thu</th>
                <th scope="col" className="m-text-6">Fri</th>
                <th scope="col" className="m-text-6">Sat</th>
                <th scope="col" className="m-text-6">Sun</th>
              </tr>
            </thead>
            <tbody data-8b-items=":scope > tr">
              <tr className="packs__am">
                <th scope="row" className="m-text-5">Morning</th>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">2</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">2</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">2</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">2</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">2</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">2</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">2</span>
                  </span>
                </td>
              </tr>
              <tr className="packs__mid">
                <th scope="row" className="m-text-5">Midday</th>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
              </tr>
              <tr className="packs__pm">
                <th scope="row" className="m-text-5">Evening</th>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">3</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">3</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">3</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">3</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">3</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">3</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">3</span>
                  </span>
                </td>
              </tr>
              <tr className="packs__bed">
                <th scope="row" className="m-text-5">Bedtime</th>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
                <td>
                  <span className="packs__dose">
                    <span className="m-text-4">1</span>
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
          {" "}
          <span className="packs__seal" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
