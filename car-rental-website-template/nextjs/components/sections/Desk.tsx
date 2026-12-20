/** desk: sticky text panel with a call button beside four staff portraits at staggered heights (demo: four people, languages in each role) (animation: scene:desk-lit) */
export default function Desk() {
  return (
    <section id="desk" data-8b-section="desk" aria-labelledby="desk-title">
      <div className="desk__panel">
        <h2 className="m-text-4" id="desk-title" data-8b-motion="light" data-8b-split="words">The desk that answers at two in the morning</h2>
        <p className="m-text">Four people run every booking, from the first e-mail to the last kilometre. You deal with the same one each time, and their mobile number comes with the keys.</p>
        <div className="m-surface desk__call">
          <p className="m-text-6">A question before you book?</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-btn" href="tel:+41220000000">
            <span className="m-btn__label">Call the desk</span>
          </a>
        </div>
      </div>
      <ul className="desk__people" data-8b-items="" data-8b-fixed="4">
        <li className="desk__person">
          <figure className="desk__photo">
            <img src="https://images.unsplash.com/photo-1781888681811-332968760c2a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9ydHJhaXQlMjB3b21hbiUyMHNtaWxpbmclMjBkYXJrJTIwc3R1ZGlvfGVufDF8MXx8fDE3OTE0NjI5OTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" alt="Léa Marchetti, smiling, in a white jacket" width="1067" height="1601" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Léa Marchetti</h3>
          <p className="m-text-7">Head of the desk · French, Italian, English</p>
        </li>
        <li className="desk__person">
          <figure className="desk__photo">
            <img src="https://images.unsplash.com/photo-1769636929261-e913ed023c83?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ydHJhaXQlMjBtYW4lMjBzbWlsaW5nJTIwZGFyayUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDYyOTk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" alt="Daniel Osei, smiling, in a dark cardigan" width="1200" height="1600" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Daniel Osei</h3>
          <p className="m-text-7">Deliveries and collections · English, French</p>
        </li>
        <li className="desk__person">
          <figure className="desk__photo">
            <img src="https://images.unsplash.com/photo-1677543167033-af3c688aa4df?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cG9ydHJhaXQlMjBtYW4lMjBzbWlsaW5nJTIwZGFyayUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDYyOTk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" alt="Tom Berger, bearded, in a flat cap" width="1280" height="1600" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Tom Berger</h3>
          <p className="m-text-7">Fleet and workshop · German, French, English</p>
        </li>
        <li className="desk__person">
          <figure className="desk__photo">
            <img src="https://images.unsplash.com/photo-1772987273687-4866382c146f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ydHJhaXQlMjB3b21hbiUyMHNtaWxpbmclMjBkYXJrJTIwc3R1ZGlvfGVufDF8MXx8fDE3OTE0NjI5OTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=330&amp;q=60" alt="Sofia Lindqvist in a dark cardigan" width="1067" height="1601" loading="lazy" />
          </figure>
          <h3 className="m-text-6">Sofia Lindqvist</h3>
          <p className="m-text-7">The night line · Swedish, English, French</p>
        </li>
      </ul>
    </section>
  );
}
