/** branches: table of nine branches with a note on each and weekday, Saturday and Sunday hours */
export default function Branches() {
  return (
    <section id="branches" data-8b-section="branches" aria-labelledby="branches-title">
      <div className="br-head l-grid">
        <h2 className="m-text-2" id="branches-title">Nine branches, <span className="m-mark" data-8b-motion="mark">one card</span>. Return anything anywhere.</h2>
        <p className="m-text">Every branch has free wi-fi, printers, a children’s corner and a librarian on the desk. Holiday hours are posted a month ahead.</p>
      </div>
      <div className="br-wrap">
        <table className="br-table">
          <caption className="sr-only">Opening hours of the nine branches</caption>
          {" "}
          <thead className="m-text-4">
            <tr>
              <th scope="col">Branch</th>
              <th scope="col">Mon–Fri</th>
              <th scope="col">Saturday</th>
              <th scope="col">Sunday</th>
            </tr>
          </thead>
          <tbody data-8b-items="">
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Central</span>
                  <span className="m-text-4">Alder Square</span>
                  <span className="m-text">Makers’ Lab and the city archive</span>
                </span>
              </th>
              <td>9:00–21:00</td>
              <td>10:00–18:00</td>
              <td>12:00–17:00</td>
            </tr>
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Riverside</span>
                  <span className="m-text-4">Quay Street</span>
                  <span className="m-text">Large print and audiobooks</span>
                </span>
              </th>
              <td>10:00–19:00</td>
              <td>10:00–17:00</td>
              <td>Closed</td>
            </tr>
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Northfield</span>
                  <span className="m-text-4">Northfield Green</span>
                  <span className="m-text">The biggest children’s floor</span>
                </span>
              </th>
              <td>9:30–18:30</td>
              <td>9:30–16:30</td>
              <td>12:00–16:00</td>
            </tr>
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Old Market</span>
                  <span className="m-text-4">Corn Exchange</span>
                  <span className="m-text">Newspapers in thirty languages</span>
                </span>
              </th>
              <td>9:00–20:00</td>
              <td>10:00–16:00</td>
              <td>Closed</td>
            </tr>
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Hillcrest</span>
                  <span className="m-text-4">Hillcrest Road</span>
                  <span className="m-text">Garden and seed library</span>
                </span>
              </th>
              <td>10:00–18:00</td>
              <td>9:00–13:00</td>
              <td>Closed</td>
            </tr>
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Eastgate</span>
                  <span className="m-text-4">Eastgate Mall, level 2</span>
                  <span className="m-text">Study floor open late</span>
                </span>
              </th>
              <td>10:00–21:30</td>
              <td>10:00–18:00</td>
              <td>11:00–17:00</td>
            </tr>
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Millbrook</span>
                  <span className="m-text-4">Millbrook Lane</span>
                  <span className="m-text">Home delivery hub</span>
                </span>
              </th>
              <td>10:00–17:30</td>
              <td>10:00–14:00</td>
              <td>Closed</td>
            </tr>
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Canal Row</span>
                  <span className="m-text-4">Wharf Building</span>
                  <span className="m-text">Records and music lending</span>
                </span>
              </th>
              <td>12:00–20:00</td>
              <td>11:00–17:00</td>
              <td>Closed</td>
            </tr>
            <tr>
              <th scope="row">
                <span className="br-name">
                  <span className="m-text-3">Southpark</span>
                  <span className="m-text-4">Southpark Pavilion</span>
                  <span className="m-text">Repair café once a month</span>
                </span>
              </th>
              <td>9:30–19:00</td>
              <td>10:00–17:00</td>
              <td>13:00–16:00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
