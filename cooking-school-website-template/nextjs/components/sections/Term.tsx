import type { CSSProperties } from 'react';

/** term: autumn timetable table with eight dated classes and places left */
export default function Term() {
  return (
    <section id="term" data-8b-section="term">
      <h2 className="term__title m-display justify wrap" data-8b-motion="spread" data-8b-split="words" style={{ '--len': "11" } as CSSProperties}>Autumn Term</h2>
      <div className="term__head wrap">
        <p className="m-text">Classes from October to December 2026. Ask for a place and we hold it for two days while you decide.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Ask for a place</span>
        </a>
      </div>
      <div className="wrap">
        <table className="term__table">
          <thead>
            <tr>
              <th className="m-label" scope="col">Date</th>
              <th className="m-label" scope="col">Course</th>
              <th className="m-label" scope="col">Teacher</th>
              <th className="m-label" scope="col">Time</th>
              <th className="m-label" scope="col">Places</th>
              <th className="m-label" scope="col">
                <span className="sr">Booking</span>
              </th>
            </tr>
          </thead>
          <tbody data-8b-items=":scope > tr" data-8b-motion="rule" data-8b-enter="90%">
            <tr>
              <td className="term__date m-text-3">Tue 13 Oct</td>
              <td className="m-text-3">
                <span className="term__course">
                  <span className="m-code">K01</span>
                  <span>The knife class</span>
                </span>
              </td>
              <td className="term__who m-text-3">Tom Ellery</td>
              <td className="term__time m-text-3">18:30 to 21:30</td>
              <td className="term__left m-text-3">3 left</td>
              <td className="m-text-3">
                <a className="m-link" href="#contact">Book</a>
              </td>
            </tr>
            <tr>
              <td className="term__date m-text-3">Sat 17 Oct</td>
              <td className="m-text-3">
                <span className="term__course">
                  <span className="m-code">B07</span>
                  <span>Sourdough, start to slice</span>
                </span>
              </td>
              <td className="term__who m-text-3">Morag Quill</td>
              <td className="term__time m-text-3">10:00 to 16:00</td>
              <td className="term__left m-text-3">5 left</td>
              <td className="m-text-3">
                <a className="m-link" href="#contact">Book</a>
              </td>
            </tr>
            <tr>
              <td className="term__date m-text-3">Thu 22 Oct</td>
              <td className="m-text-3">
                <span className="term__course">
                  <span className="m-code">H05</span>
                  <span>The whole fish</span>
                </span>
              </td>
              <td className="term__who m-text-3">Idris Fenwick</td>
              <td className="term__time m-text-3">18:30 to 21:30</td>
              <td className="term__left m-text-3">Full</td>
              <td className="m-text-3">
                <a className="m-link" href="#contact">Waiting list</a>
              </td>
            </tr>
            <tr>
              <td className="term__date m-text-3">Sat 31 Oct</td>
              <td className="m-text-3">
                <span className="term__course">
                  <span className="m-code">P11</span>
                  <span>Choux and the creams that fill it</span>
                </span>
              </td>
              <td className="term__who m-text-3">Hana Bell</td>
              <td className="term__time m-text-3">10:00 to 16:00</td>
              <td className="term__left m-text-3">2 left</td>
              <td className="m-text-3">
                <a className="m-link" href="#contact">Book</a>
              </td>
            </tr>
            <tr>
              <td className="term__date m-text-3">Wed 4 Nov</td>
              <td className="m-text-3">
                <span className="term__course">
                  <span className="m-code">B12</span>
                  <span>Pasta by hand</span>
                </span>
              </td>
              <td className="term__who m-text-3">Morag Quill</td>
              <td className="term__time m-text-3">18:30 to 21:30</td>
              <td className="term__left m-text-3">6 left</td>
              <td className="m-text-3">
                <a className="m-link" href="#contact">Book</a>
              </td>
            </tr>
            <tr>
              <td className="term__date m-text-3">Sat 14 Nov</td>
              <td className="m-text-3">
                <span className="term__course">
                  <span className="m-code">H02</span>
                  <span>Cooking over wood</span>
                </span>
              </td>
              <td className="term__who m-text-3">Idris Fenwick</td>
              <td className="term__time m-text-3">10:00 to 17:00</td>
              <td className="term__left m-text-3">4 left</td>
              <td className="m-text-3">
                <a className="m-link" href="#contact">Book</a>
              </td>
            </tr>
            <tr>
              <td className="term__date m-text-3">Sat 28 Nov</td>
              <td className="m-text-3">
                <span className="term__course">
                  <span className="m-code">L04</span>
                  <span>Pickles and the long ferment</span>
                </span>
              </td>
              <td className="term__who m-text-3">Tom Ellery</td>
              <td className="term__time m-text-3">10:00 to 16:00</td>
              <td className="term__left m-text-3">8 left</td>
              <td className="m-text-3">
                <a className="m-link" href="#contact">Book</a>
              </td>
            </tr>
            <tr>
              <td className="term__date m-text-3">Sat 12 Dec</td>
              <td className="m-text-3">
                <span className="term__course">
                  <span className="m-code">P11</span>
                  <span>Choux and the creams that fill it</span>
                </span>
              </td>
              <td className="term__who m-text-3">Hana Bell</td>
              <td className="term__time m-text-3">10:00 to 16:00</td>
              <td className="term__left m-text-3">7 left</td>
              <td className="m-text-3">
                <a className="m-link" href="#contact">Book</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
