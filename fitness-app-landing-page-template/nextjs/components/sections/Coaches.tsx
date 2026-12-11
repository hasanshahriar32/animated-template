import type { CSSProperties } from 'react';

/** coaches: four coaches as large overlapping round portraits with name, discipline pill and one line; lime Find my coach button */
export default function Coaches() {
  return (
    <section id="coaches" className="l-panel m-surface-4" data-8b-section="coaches">
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">Coaches who<br />know you</h2>
      </div>
      <div className="l-panel__body">
        <p className="co-lead m-text-5">Two hundred certified coaches write the sessions, check your form videos and answer in the chat. You pick one; the app keeps them in the loop.</p>
        <ul className="co-list" data-8b-items=":scope > li">
          <li className="co-item">
            <figure className="co-photo">
              <img src="https://images.unsplash.com/photo-1577744168855-0391d2ed2b3a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c21pbGluZyUyMG1hbiUyMHNwb3J0c3dlYXIlMjBwb3J0cmFpdHxlbnwxfDJ8fHwxNzkxMjMyMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="Coach Marcus Hale, arms crossed, in a black training shirt" width="3786" height="3786" loading="lazy" />
            </figure>
            <h3 className="m-text-3">Marcus Hale</h3>
            {" "}
            <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "28deg" } as CSSProperties}>Strength</span>
            {" "}
            <p className="m-text">Twelve years under the barbell, zero ego lifting.</p>
          </li>
          <li className="co-item">
            <figure className="co-photo">
              <img src="https://images.unsplash.com/photo-1635862649934-4d7f4e46742b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZmVtYWxlJTIwcnVubmVyJTIwcG9ydHJhaXQlMjBzdHVkaW8lMjBsaWdodCUyMGJhY2tncm91bmR8ZW58MXwxfHx8MTc5MTIzMjE1Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="Coach Ama Boateng smiling in an orange sports top" width="3827" height="4949" loading="lazy" />
            </figure>
            <h3 className="m-text-3">Ama Boateng</h3>
            {" "}
            <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "-28deg" } as CSSProperties}>HIIT</span>
            {" "}
            <p className="m-text">Short, loud and brutally efficient twenty-minute sessions.</p>
          </li>
          <li className="co-item">
            <figure className="co-photo">
              <img src="https://images.unsplash.com/photo-1683848644087-c3cb69b77d4f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBhdGhsZXRlJTIwcG9ydHJhaXQlMjBzdHVkaW98ZW58MXwxfHx8MTc5MTIzMjEzNnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="Coach Lena Ortiz with a long braid, arms crossed" width="2624" height="3936" loading="lazy" />
            </figure>
            <h3 className="m-text-3">Lena Ortiz</h3>
            {" "}
            <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "28deg" } as CSSProperties}>Pilates</span>
            {" "}
            <p className="m-text">Core, posture and the mobility everyone skips.</p>
          </li>
          <li className="co-item">
            <figure className="co-photo">
              <img src="https://images.unsplash.com/photo-1623605931891-d5b95ee98459?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c21pbGluZyUyMG1hbiUyMHNwb3J0c3dlYXIlMjBwb3J0cmFpdHxlbnwxfDJ8fHwxNzkxMjMyMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" alt="Coach Dev Malik smiling in a gym" width="3456" height="3378" loading="lazy" />
            </figure>
            <h3 className="m-text-3">Dev Malik</h3>
            {" "}
            <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "-28deg" } as CSSProperties}>Cycling</span>
            {" "}
            <p className="m-text">Builds your engine one cadence drill at a time.</p>
          </li>
        </ul>
        <div className="co-foot">
          <a className="m-btn-2" href="#get-app">
            <span className="m-btn__label">Find my coach</span>
          </a>
          <a className="m-link" href="#pricing">
            <span className="m-link__label">Coaching is in every paid plan</span>
          </a>
        </div>
      </div>
    </section>
  );
}
