/** course: two scorecards, Out and In, with hole name, par and yards, sliding into line from below and above beside an aerial photo; totals and a note (animation: scene:course) */
export default function Course() {
  return (
    <section id="course" data-8b-section="course">
      <div className="cs-head grid12 wrap">
        <h2 className="cs-label m-text-2">The course</h2>
        <p className="cs-lead m-text-3" data-8b-motion="rise" data-8b-split="lines">Nine holes out along the shore, nine home through the dunes. Par 71 from the back tees, and not a single tree on it.</p>
      </div>
      <div className="cs-track">
        <div className="cs-stage">
          <table className="cs-nine cs-out m-text-2">
            <caption className="m-text-5">Out</caption>
            {" "}
            <thead>
              <tr>
                <th scope="col">Hole</th>
                <th scope="col">Name</th>
                <th scope="col">Par</th>
                <th scope="col">Yards</th>
              </tr>
            </thead>
            <tbody data-8b-items="">
              <tr>
                <th scope="row">1</th>
                <td>
                  <span className="m-text-5">Harbour</span>
                </td>
                <td>4</td>
                <td>382</td>
              </tr>
              <tr>
                <th scope="row">2</th>
                <td>
                  <span className="m-text-5">Saltings</span>
                </td>
                <td>4</td>
                <td>405</td>
              </tr>
              <tr>
                <th scope="row">3</th>
                <td>
                  <span className="m-text-5">Lookout</span>
                </td>
                <td>3</td>
                <td>168</td>
              </tr>
              <tr>
                <th scope="row">4</th>
                <td>
                  <span className="m-text-5">Long Bents</span>
                </td>
                <td>5</td>
                <td>512</td>
              </tr>
              <tr>
                <th scope="row">5</th>
                <td>
                  <span className="m-text-5">Whin</span>
                </td>
                <td>4</td>
                <td>371</td>
              </tr>
              <tr>
                <th scope="row">6</th>
                <td>
                  <span className="m-text-5">Sea Wall</span>
                </td>
                <td>4</td>
                <td>436</td>
              </tr>
              <tr>
                <th scope="row">7</th>
                <td>
                  <span className="m-text-5">Ness</span>
                </td>
                <td>3</td>
                <td>142</td>
              </tr>
              <tr>
                <th scope="row">8</th>
                <td>
                  <span className="m-text-5">Curlew</span>
                </td>
                <td>4</td>
                <td>398</td>
              </tr>
              <tr>
                <th scope="row">9</th>
                <td>
                  <span className="m-text-5">Turn</span>
                </td>
                <td>4</td>
                <td>410</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>Front nine</th>
                <td>35</td>
                <td>3,224</td>
              </tr>
            </tfoot>
          </table>
          <figure className="cs-photo">
            <div className="cs-pan">
              <img src="https://images.unsplash.com/photo-1700667315305-ef2a027f9078?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Z29sZiUyMGNvdXJzZSUyMGFlcmlhbHxlbnwxfDB8fHwxNzkxNTcxMDc5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1110&q=60" width="1600" height="1066" alt="A fairway from straight above, mown in stripes, with pale bunkers and a patch of gorse between two holes" loading="lazy" />
            </div>
          </figure>
          <table className="cs-nine cs-in m-text-2">
            <caption className="m-text-5">In</caption>
            {" "}
            <thead>
              <tr>
                <th scope="col">Hole</th>
                <th scope="col">Name</th>
                <th scope="col">Par</th>
                <th scope="col">Yards</th>
              </tr>
            </thead>
            <tbody data-8b-items="">
              <tr>
                <th scope="row">10</th>
                <td>
                  <span className="m-text-5">Beacon</span>
                </td>
                <td>4</td>
                <td>420</td>
              </tr>
              <tr>
                <th scope="row">11</th>
                <td>
                  <span className="m-text-5">Hollow</span>
                </td>
                <td>4</td>
                <td>364</td>
              </tr>
              <tr>
                <th scope="row">12</th>
                <td>
                  <span className="m-text-5">Dyke</span>
                </td>
                <td>5</td>
                <td>538</td>
              </tr>
              <tr>
                <th scope="row">13</th>
                <td>
                  <span className="m-text-5">Tern</span>
                </td>
                <td>3</td>
                <td>186</td>
              </tr>
              <tr>
                <th scope="row">14</th>
                <td>
                  <span className="m-text-5">Punchbowl</span>
                </td>
                <td>4</td>
                <td>344</td>
              </tr>
              <tr>
                <th scope="row">15</th>
                <td>
                  <span className="m-text-5">Gully</span>
                </td>
                <td>4</td>
                <td>452</td>
              </tr>
              <tr>
                <th scope="row">16</th>
                <td>
                  <span className="m-text-5">Bents</span>
                </td>
                <td>3</td>
                <td>205</td>
              </tr>
              <tr>
                <th scope="row">17</th>
                <td>
                  <span className="m-text-5">Lifeboat</span>
                </td>
                <td>4</td>
                <td>431</td>
              </tr>
              <tr>
                <th scope="row">18</th>
                <td>
                  <span className="m-text-5">Home</span>
                </td>
                <td>5</td>
                <td>496</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={2}>Back nine</th>
                <td>36</td>
                <td>3,436</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      <p className="cs-total m-text-2 wrap">Eighteen holes, par 71, 6,660 yards from the back tees and 6,120 from the yellow. Card and course guide from the pro shop.</p>
    </section>
  );
}
