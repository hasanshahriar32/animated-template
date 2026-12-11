import type { CSSProperties } from 'react';

/** disciplines: four disciplines as full-width pill rows: big name, weekly class count, one line and a photo (animation: scene:disciplines) */
export default function Disciplines() {
  return (
    <section id="disciplines" className="l-panel m-surface-3" data-8b-section="disciplines">
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">Train<br />anything</h2>
      </div>
      <div className="l-panel__body">
        <p className="ds-lead m-text-5">Five disciplines, one plan. Mix them freely: Kurvo balances the load so Tuesday's legs survive Wednesday's ride.</p>
        <ul className="ds-rows" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="ds-row m-surface-4" style={{ '--disciplines-li-ds-row-rotate-from': "-9deg", '--disciplines-li-ds-row-translate-from': "22%", '--disciplines-li-ds-row-translate-from-2': "50px", '--disciplines-li-ds-row-rotate-from-m': "-5deg", '--disciplines-li-ds-row-translate-from-m': "5%", '--disciplines-li-ds-row-translate-from-2-m': "24px" } as CSSProperties}>
            <h3 className="ds-name m-text-2" style={{ '--len': "8" } as CSSProperties}>Strength</h3>
            <div className="ds-info">
              <span className="m-badge-3">36 classes a week</span>
              <p className="m-text">Barbell, kettlebell and bodyweight blocks, progressed every week.</p>
            </div>
            <figure className="ds-photo">
              <img src="https://images.unsplash.com/photo-1635863800416-01eaf5b6be2d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2V0dGxlYmVsbCUyMHRyYWluaW5nJTIwd29tYW58ZW58MXwxfHx8MTc5MTIzMjE4OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Athlete in orange holding a yellow kettlebell in a deep lunge" width="3840" height="5760" loading="lazy" style={{ '--ds-y': "23%" } as CSSProperties} />
            </figure>
          </li>
          <li className="ds-row m-surface-2" style={{ '--disciplines-li-ds-row-rotate-from': "7deg", '--disciplines-li-ds-row-translate-from': "-8%", '--disciplines-li-ds-row-translate-from-2': "100px", '--disciplines-li-ds-row-rotate-from-m': "4deg", '--disciplines-li-ds-row-translate-from-m': "-3%", '--disciplines-li-ds-row-translate-from-2-m': "48px" } as CSSProperties}>
            <h3 className="ds-name m-text-2" style={{ '--len': "7" } as CSSProperties}>Cycling</h3>
            <div className="ds-info">
              <span className="m-badge-3">28 classes a week</span>
              <p className="m-text">Indoor rides synced to your bike, from recovery spins to climbs.</p>
            </div>
            <figure className="ds-photo">
              <img src="https://images.unsplash.com/photo-1784819482818-36e4b287d6dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aW5kb29yJTIwY3ljbGluZyUyMGNsYXNzfGVufDF8MXx8fDE3OTEyMzIxODd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Athlete riding a stationary bike in a dark gym" width="4128" height="6192" loading="lazy" />
            </figure>
          </li>
          <li className="ds-row m-surface" style={{ '--disciplines-li-ds-row-rotate-from': "-5deg", '--disciplines-li-ds-row-translate-from': "34%", '--disciplines-li-ds-row-translate-from-2': "150px", '--disciplines-li-ds-row-rotate-from-m': "-3deg", '--disciplines-li-ds-row-translate-from-m': "7%", '--disciplines-li-ds-row-translate-from-2-m': "72px" } as CSSProperties}>
            <h3 className="ds-name m-text-2" style={{ '--len': "4" } as CSSProperties}>HIIT</h3>
            <div className="ds-info">
              <span className="m-badge-3">40 classes a week</span>
              <p className="m-text">Twenty minutes, no equipment, heart rate in the right zone.</p>
            </div>
            <figure className="ds-photo">
              <img src="https://images.unsplash.com/photo-1575898311530-2af21854a893?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZ1bmN0aW9uYWwlMjB0cmFpbmluZyUyMG1hbiUyMGd5bXxlbnwxfDF8fHwxNzkxMjMyMTg4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Athlete doing pull-ups on a rig in a bright gym" width="4480" height="6720" loading="lazy" style={{ '--ds-y': "8%" } as CSSProperties} />
            </figure>
          </li>
          <li className="ds-row m-surface-4" style={{ '--disciplines-li-ds-row-rotate-from': "10deg", '--disciplines-li-ds-row-translate-from': "6%", '--disciplines-li-ds-row-translate-from-2': "200px", '--disciplines-li-ds-row-rotate-from-m': "5deg", '--disciplines-li-ds-row-translate-from-m': "2%", '--disciplines-li-ds-row-translate-from-2-m': "96px" } as CSSProperties}>
            <h3 className="ds-name m-text-2" style={{ '--len': "4" } as CSSProperties}>Yoga</h3>
            <div className="ds-info">
              <span className="m-badge-3">22 classes a week</span>
              <p className="m-text">Flows that undo the week, timed for the evenings you need them.</p>
            </div>
            <figure className="ds-photo">
              <img src="https://images.unsplash.com/photo-1667890786022-83bca6c4f4c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjB5b2dhJTIwcG9zZSUyMHN0dWRpbyUyMGxpZ2h0fGVufDF8MXx8fDE3OTEyMzIxODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="Woman in white holding a seated yoga twist on a dark background" width="4672" height="7008" loading="lazy" style={{ '--ds-y': "32%" } as CSSProperties} />
            </figure>
          </li>
        </ul>
      </div>
    </section>
  );
}
