/** teachers: four teacher cards: name, the glyph of their class, portrait, role and a two-line bio */
export default function Teachers() {
  return (
    <section id="teachers" data-8b-section="teachers" aria-labelledby="teachers-title">
      <header className="te-head">
        <h2 className="m-text-3" id="teachers-title" data-8b-motion="rise">Teachers who watch</h2>
        <p className="m-text" data-8b-motion="rise">Four teachers, each trained for 450 hours on every piece of apparatus. They teach small rooms on purpose: correcting you is the job.</p>
      </header>
      <ul className="te-list" data-8b-items=":scope > li">
        <li className="te-card m-surface" data-8b-motion="glide">
          <div className="te-top">
            <h3 className="m-text-4">Isla Kerr</h3>
            <svg className="m-glyph" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="9.8" r="5.6" />
              <circle cx="16" cy="22.2" r="5.6" />
              <circle cx="9.8" cy="16" r="5.6" />
              <circle cx="22.2" cy="16" r="5.6" />
            </svg>
          </div>
          <figure className="te-photo">
            <img src="https://images.unsplash.com/photo-1581423880338-b9e4f9718df6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Zml0bmVzcyUyMGluc3RydWN0b3IlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNTY3ODQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="4480" height="6720" alt="Portrait of Isla Kerr, arms folded, in a black sports top" loading="lazy" />
          </figure>
          <p className="te-role m-text-7">Founder · Tower and back care</p>
          <p className="m-text">Eleven years as a physiotherapist before she bought her first reformer. Teaches the Tuesday back class.</p>
        </li>
        <li className="te-card m-surface" data-8b-motion="glide">
          <div className="te-top">
            <h3 className="m-text-4">Callum Reid</h3>
            <svg className="m-glyph" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M16 3.5v25M5.2 9.75l21.6 12.5M5.2 22.25l21.6-12.5" />
            </svg>
          </div>
          <figure className="te-photo">
            <img src="https://images.unsplash.com/photo-1652550616981-e4dcabc0b489?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGZpdG5lc3MlMjBpbnN0cnVjdG9yJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTU2Nzg0NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="3885" height="5820" alt="Portrait of Callum Reid, bearded, in a white vest" loading="lazy" />
          </figure>
          <p className="te-role m-text-7">Reformer · Early classes</p>
          <p className="m-text">Rebuilt his own knee on a reformer after rugby. Runs the seven o'clock classes and the runners' block.</p>
        </li>
        <li className="te-card m-surface" data-8b-motion="glide">
          <div className="te-top">
            <h3 className="m-text-4">Marisol Ortega</h3>
            <svg className="m-glyph" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="12" />
              <circle cx="16" cy="11.5" r="4.6" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <figure className="te-photo">
            <img src="https://images.unsplash.com/photo-1685811984028-4e545c757abc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGZpdG5lc3MlMjBpbnN0cnVjdG9yJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTU2Nzg0NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="4000" height="6000" alt="Portrait of Marisol Ortega, smiling, in glasses and a black sports top" loading="lazy" />
          </figure>
          <p className="te-role m-text-7">Mat · Pregnancy and after</p>
          <p className="m-text">Trained in pre- and postnatal Pilates in Madrid. Teaches Mat and the mothers' mornings.</p>
        </li>
        <li className="te-card m-surface" data-8b-motion="glide">
          <div className="te-top">
            <h3 className="m-text-4">Tom Baird</h3>
            <svg className="m-glyph" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M16 16V4.5a5.75 5.75 0 0 1 0 11.5zM16 16h11.5a5.75 5.75 0 0 1-11.5 0zM16 16v11.5a5.75 5.75 0 0 1 0-11.5zM16 16H4.5a5.75 5.75 0 0 1 11.5 0z" fill="currentColor" stroke="none" />
            </svg>
          </div>
          <figure className="te-photo">
            <img src="https://images.unsplash.com/photo-1595886509089-b691b210fc5c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Zml0bmVzcyUyMGluc3RydWN0b3IlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNTY3ODQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="3648" height="4560" alt="Portrait of Tom Baird, hands on hips, in a black T-shirt" loading="lazy" />
          </figure>
          <p className="te-role m-text-7">Ring · Strength</p>
          <p className="m-text">A strength coach who came for his hamstrings and stayed to teach. Leads Ring and the Sunday release.</p>
        </li>
      </ul>
    </section>
  );
}
