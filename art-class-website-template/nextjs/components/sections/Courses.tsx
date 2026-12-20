/** courses: five courses as a list: course name, weeks, day, time and fee, a short description, a reserve link and a photo (animation: scene:courses-print) */
export default function Courses() {
  return (
    <section id="courses" className="l-grid" data-8b-section="courses" aria-labelledby="courses-title">
      <div className="cr-head">
        <div className="cr-head-text">
          <h2 className="m-text-2" id="courses-title">Five ways to <span className="m-mark" data-8b-motion="mark" data-8b-enter="84%">start</span></h2>
          <p className="cr-intro m-text">Every course runs once a week for a term, in the same room on Example Street. Pick by what you want your hand to do; the tutors will move you if another table suits you better.</p>
        </div>
        <p className="cr-aside m-text-3">kit and paper included</p>
      </div>
      <div className="cr-list" data-8b-items="" data-8b-fixed="5">
        <article className="cr-item">
          <div className="cr-body">
            <span className="cr-tag m-text-3">start here</span>
            {" "}
            <h3 className="m-text-6">Drawing from Observation</h3>
            <p className="cr-meta m-text-5">10 weeks · Tuesdays 18:30–20:30 · £240</p>
            <p className="cr-desc m-text">Pencil, a still life and a plumb line: measure, block in and shade what is actually in front of you, not what you think is there.</p>
            {" "}
            <a className="m-link" href="#contact">Reserve a place</a>
          </div>
          <figure className="cr-print m-surface">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1695313129813-6a10cdcbb2f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c2tldGNoYm9vayUyMHBlbmNpbCUyMGRyYXdpbmd8ZW58MXwwfHx8MTc5MTQ3MTE0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="A shaded pencil study of a sphere on a sketchbook page, with the pencil beside it" width="1600" height="900" loading="lazy" decoding="async" />
            </div>
          </figure>
        </article>
        <article className="cr-item">
          <div className="cr-body">
            <span className="cr-tag m-text-3">no experience needed</span>
            {" "}
            <h3 className="m-text-6">Broad-Nib Italic</h3>
            <p className="cr-meta m-text-5">8 weeks · Wednesdays 18:30–20:30 · £210</p>
            <p className="cr-desc m-text">The everyday hand of the Renaissance, written with a chisel-edged nib held at one steady angle. Most people's first love.</p>
            {" "}
            <a className="m-link" href="#contact">Reserve a place</a>
          </div>
          <figure className="cr-print m-surface">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1597845988847-c0106a43384e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aXRhbGljJTIwY2FsbGlncmFwaHl8ZW58MXwwfHx8MTc5MTQ3MTIyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Close-up of large broad-nib letters on a ruled sheet with a red guideline" width="1600" height="1200" loading="lazy" decoding="async" />
            </div>
          </figure>
        </article>
        <article className="cr-item">
          <div className="cr-body">
            <span className="cr-tag m-text-3">after Italic</span>
            {" "}
            <h3 className="m-text-6">Pointed-Pen Copperplate</h3>
            <p className="cr-meta m-text-5">8 weeks · Thursdays 18:30–20:30 · £225</p>
            <p className="cr-desc m-text">Hairlines and swells from a flexible nib: pressure on every downstroke, none on the way up, and a lot of patience with loops.</p>
            {" "}
            <a className="m-link" href="#contact">Reserve a place</a>
          </div>
          <figure className="cr-print m-surface">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1646442064656-1f5442f906d3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aXRhbGljJTIwY2FsbGlncmFwaHl8ZW58MXwwfHx8MTc5MTQ3MTIyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A page of flowing copperplate script in blue ink" width="1600" height="1067" loading="lazy" decoding="async" />
            </div>
          </figure>
        </article>
        <article className="cr-item">
          <div className="cr-body">
            <span className="cr-tag m-text-3">loosen up</span>
            {" "}
            <h3 className="m-text-6">Brush &amp; Ink</h3>
            <p className="cr-meta m-text-5">6 weeks · Saturdays 10:00–12:30 · £180</p>
            <p className="cr-desc m-text">Big brushes, black ink and stacks of newsprint. Fast marks that use the whole arm, and nothing on the table too precious to spoil.</p>
            {" "}
            <a className="m-link" href="#contact">Reserve a place</a>
          </div>
          <figure className="cr-print m-surface">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1769613704997-13a44ed4c244?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aW5rJTIwYnJ1c2glMjBkcmF3aW5nfGVufDF8MHx8fDE3OTE0NzEyMjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="Bold black brush-and-ink marks on white paper" width="1600" height="1305" loading="lazy" decoding="async" />
            </div>
          </figure>
        </article>
        <article className="cr-item">
          <div className="cr-body">
            <span className="cr-tag m-text-3">all levels</span>
            {" "}
            <h3 className="m-text-6">Line &amp; Wash</h3>
            <p className="cr-meta m-text-5">6 weeks · Saturdays 14:00–16:30 · £190</p>
            <p className="cr-desc m-text">A fine pen line held together by quick washes of colour. The course people take before a holiday, so they come back with a sketchbook.</p>
            {" "}
            <a className="m-link" href="#contact">Reserve a place</a>
          </div>
          <figure className="cr-print m-surface">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1783369997526-292357094347?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aW5rJTIwYnJ1c2glMjBkcmF3aW5nfGVufDF8MHx8fDE3OTE0NzEyMjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A hand painting a blue fish with a fine brush on white paper" width="1600" height="1067" loading="lazy" decoding="async" />
            </div>
          </figure>
        </article>
      </div>
    </section>
  );
}
