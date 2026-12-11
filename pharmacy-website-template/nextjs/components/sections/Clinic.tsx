/** walk-in-clinic: folder with four photos that wipe over each other beside a column of four conditions, with a marker that steps down the list (animation: scene:clinic) */
export default function Clinic() {
  return (
    <section id="clinic" className="l-folder" data-8b-section="walk-in-clinic" data-tab="2">
      <span className="l-folder__tab l-tab m-tab" aria-hidden="true">Clinic</span>
      {" "}
      <div className="clinic__sheet m-surface">
        <h2 className="m-text-3 clinic__head">Seen today in the room behind the counter, with no appointment</h2>
        <div className="clinic__photos">
          <figure className="m-photo" data-step="3">
            <img src="https://images.unsplash.com/photo-1631815590016-ebce183022ce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Ymxvb2QlMjBwcmVzc3VyZSUyMGNoZWNrfGVufDF8MHx8fDE3OTE0MDUxMjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" alt="A pharmacist in red takes an older woman's blood pressure" width="1600" height="1064" loading="lazy" />
          </figure>
          <figure className="m-photo" data-step="2">
            <img src="https://images.unsplash.com/photo-1737098150410-a82d4950ef16?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c29yZSUyMHRocm9hdHxlbnwxfDF8fHwxNzkxNDA1MTI2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="A woman in a striped scarf about to sneeze into a tissue" width="1600" height="2400" loading="lazy" />
          </figure>
          <figure className="m-photo" data-step="1">
            <img src="https://images.unsplash.com/photo-1737093889885-8e827af13eb6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c29yZSUyMHRocm9hdHxlbnwxfDF8fHwxNzkxNDA1MTI2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="A woman pressing her hands over both ears, eyes shut" width="1600" height="2400" loading="lazy" />
          </figure>
          <figure className="m-photo" data-step="0">
            <img src="https://images.unsplash.com/photo-1635817301822-0f6fe9a4c0b2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHNvcmUlMjB0aHJvYXR8ZW58MXwxfHx8MTc5MTQwNTEyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="A woman with her head tipped back, a hand at her throat" width="1600" height="2400" loading="lazy" />
          </figure>
        </div>
        <div className="clinic__word">
          <p className="m-text-2 clinic__big">Walk in</p>
          <p className="m-text-5">The Hale clinic room · Mon–Sat</p>
          <p className="m-text clinic__text">A pharmacist sees you privately for ten minutes, can treat seven common conditions under the NHS Pharmacy First service, and tells you plainly when it needs your GP instead.</p>
        </div>
      </div>
      <div className="clinic__col">
        <span className="clinic__marker" aria-hidden="true" />
        {" "}
        <ul className="clinic__list" data-8b-items=":scope > li">
          <li className="clinic__cell m-surface-2">
            <p className="m-text-5">Ages 5 and over</p>
            <p className="m-text-4">Sore throat</p>
            <p className="m-text-5 clinic__note">Checked, treated or referred the same day.</p>
          </li>
          <li className="clinic__cell m-surface-2">
            <p className="m-text-5">Ages 1 to 17</p>
            <p className="m-text-4">Earache</p>
            <p className="m-text-5 clinic__note">We look inside with an otoscope before anything is prescribed.</p>
          </li>
          <li className="clinic__cell m-surface-2">
            <p className="m-text-5">Ages 12 and over</p>
            <p className="m-text-4">Sinusitis</p>
            <p className="m-text-5 clinic__note">Most clear by themselves; we tell you which ones won't.</p>
          </li>
          <li className="clinic__cell m-surface-2">
            <p className="m-text-5">Ages 40 and over, free</p>
            <p className="m-text-4">Blood pressure</p>
            <p className="m-text-5 clinic__note">A reading in five minutes, sent to your GP if it is high.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
