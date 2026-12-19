import type { CSSProperties } from 'react';

/** leaderboard: results table of eight drivers with position, driver, kart, grid, best lap and gap (demo: Saturday Grand Prix final) (animation: scene:leaderboard) */
export default function Leaderboard() {
  return (
    <section id="leaderboard" className="section lb" data-8b-section="leaderboard" aria-labelledby="leaderboard-title">
      <div className="lb__head wrap">
        <h2 className="m-text-2" id="leaderboard-title">How Saturday finished</h2>
        <p className="m-text">Grand Prix final, Sprint 270 class, fifteen laps. Grid set by qualifying; the board resets every Monday at noon.</p>
      </div>
      <div className="lb__wrap wrap">
        <table className="lb__table">
          <caption className="sr-only">Saturday Grand Prix final results</caption>
          {" "}
          <thead>
            <tr>
              <th scope="col" className="m-text-4">Pos</th>
              <th scope="col" className="m-text-4">Driver</th>
              <th scope="col" className="m-text-4">Grid</th>
              <th scope="col" className="m-text-4">Best lap</th>
              <th scope="col" className="m-text-4">Gap</th>
            </tr>
          </thead>
          <tbody className="lb__rows" data-8b-items="" data-8b-fixed="8">
            <tr className="lb__row" style={{ '--lb-grid': "3" } as CSSProperties}>
              <td className="lb__pos">1</td>
              <td className="lb__driver">
                <span className="lb__name m-text-3">Jade Okafor</span>
                <span className="lb__kart m-text-4">Kart 14</span>
              </td>
              <td className="lb__grid">3</td>
              <td className="lb__lap">41.382</td>
              <td className="lb__gap">Winner</td>
            </tr>
            <tr className="lb__row" style={{ '--lb-grid': "1" } as CSSProperties}>
              <td className="lb__pos">2</td>
              <td className="lb__driver">
                <span className="lb__name m-text-3">Tom Hurst</span>
                <span className="lb__kart m-text-4">Kart 07</span>
              </td>
              <td className="lb__grid">1</td>
              <td className="lb__lap">41.519</td>
              <td className="lb__gap">+1.204</td>
            </tr>
            <tr className="lb__row" style={{ '--lb-grid': "5" } as CSSProperties}>
              <td className="lb__pos">3</td>
              <td className="lb__driver">
                <span className="lb__name m-text-3">Priya Nair</span>
                <span className="lb__kart m-text-4">Kart 22</span>
              </td>
              <td className="lb__grid">5</td>
              <td className="lb__lap">41.604</td>
              <td className="lb__gap">+2.870</td>
            </tr>
            <tr className="lb__row" style={{ '--lb-grid': "2" } as CSSProperties}>
              <td className="lb__pos">4</td>
              <td className="lb__driver">
                <span className="lb__name m-text-3">Dan Kowalski</span>
                <span className="lb__kart m-text-4">Kart 03</span>
              </td>
              <td className="lb__grid">2</td>
              <td className="lb__lap">41.771</td>
              <td className="lb__gap">+3.512</td>
            </tr>
            <tr className="lb__row" style={{ '--lb-grid': "8" } as CSSProperties}>
              <td className="lb__pos">5</td>
              <td className="lb__driver">
                <span className="lb__name m-text-3">Ellie Marsh</span>
                <span className="lb__kart m-text-4">Kart 18</span>
              </td>
              <td className="lb__grid">8</td>
              <td className="lb__lap">41.935</td>
              <td className="lb__gap">+5.046</td>
            </tr>
            <tr className="lb__row" style={{ '--lb-grid': "4" } as CSSProperties}>
              <td className="lb__pos">6</td>
              <td className="lb__driver">
                <span className="lb__name m-text-3">Sami Haddad</span>
                <span className="lb__kart m-text-4">Kart 11</span>
              </td>
              <td className="lb__grid">4</td>
              <td className="lb__lap">42.048</td>
              <td className="lb__gap">+6.318</td>
            </tr>
            <tr className="lb__row" style={{ '--lb-grid': "7" } as CSSProperties}>
              <td className="lb__pos">7</td>
              <td className="lb__driver">
                <span className="lb__name m-text-3">Owen Price</span>
                <span className="lb__kart m-text-4">Kart 09</span>
              </td>
              <td className="lb__grid">7</td>
              <td className="lb__lap">42.210</td>
              <td className="lb__gap">+8.075</td>
            </tr>
            <tr className="lb__row" style={{ '--lb-grid': "6" } as CSSProperties}>
              <td className="lb__pos">8</td>
              <td className="lb__driver">
                <span className="lb__name m-text-3">Grace Liu</span>
                <span className="lb__kart m-text-4">Kart 26</span>
              </td>
              <td className="lb__grid">6</td>
              <td className="lb__lap">42.377</td>
              <td className="lb__gap">+9.660</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
