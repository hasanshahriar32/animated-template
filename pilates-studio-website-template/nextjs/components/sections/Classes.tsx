/** classes: four class formats as full-width rounded rails: big name, description, length, level and class size, and a photo (demo: Reformer, Tower, Mat, Ring) (animation: scene:classes) */
export default function Classes() {
  return (
    <section id="classes" data-8b-section="classes" aria-labelledby="classes-title">
      <header className="cl-head">
        <h2 className="m-text-3" id="classes-title">Four ways onto the apparatus</h2>
        <p className="m-text">Most people start on the Reformer and add the others as their body asks for them. Every class is booked by the place, and every place comes with a teacher's eyes on you.</p>
      </header>
      <div className="cl-wrap">
        <div className="cl-carriage" aria-hidden="true" />
        <ol className="cl-rails" data-8b-items=":scope > li">
          <li className="cl-rail m-surface is-on">
            <h3 className="cl-name m-text-8">Reformer</h3>
            <div className="cl-text">
              <p className="m-text">A sliding carriage on springs, with straps for hands and feet. The springs resist both ways, so every movement is worked on the way out and again on the way back.</p>
              <p className="cl-meta m-text-7">50 minutes · All levels · Up to 8 people</p>
            </div>
            <figure className="cl-photo">
              <img src="https://images.unsplash.com/photo-1717500251741-cdbc93342d5a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGlsYXRlcyUyMHJlZm9ybWVyJTIwY2xhc3N8ZW58MXwwfHx8MTc5MTU2Nzc2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" width="7008" height="4672" alt="A woman in a side stretch on a wooden reformer, one arm reaching over her head" loading="lazy" />
            </figure>
          </li>
          <li className="cl-rail m-surface">
            <h3 className="cl-name m-text-8">Tower</h3>
            <div className="cl-text">
              <p className="m-text">A frame of springs and bars fixed to the wall. Slower, heavier work for hips and shoulders, and the class we send stiff backs to first.</p>
              <p className="cl-meta m-text-7">50 minutes · Level 2 · Up to 4 people</p>
            </div>
            <figure className="cl-photo">
              <img src="https://images.unsplash.com/photo-1717500251718-42ace0648aca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBpbGF0ZXMlMjByZWZvcm1lcnxlbnwxfDF8fHwxNzkxNTY3NzY2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="4672" height="7008" alt="A woman lying on a tower bed with both feet in sprung straps, legs lifted" loading="lazy" />
            </figure>
          </li>
          <li className="cl-rail m-surface">
            <h3 className="cl-name m-text-8">Mat</h3>
            <div className="cl-text">
              <p className="m-text">No machine, just your own weight and a mat. The original repertoire, taught slowly, and the one you can take home with you.</p>
              <p className="cl-meta m-text-7">45 minutes · All levels · Up to 12 people</p>
            </div>
            <figure className="cl-photo">
              <img src="https://images.unsplash.com/photo-1763403921315-f2ef8697199f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGlsYXRlcyUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNTY3Nzk0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" width="4160" height="5547" alt="Three women on mats lifting one leg each from a shoulder bridge" loading="lazy" />
            </figure>
          </li>
          <li className="cl-rail m-surface">
            <h3 className="cl-name m-text-8">Ring</h3>
            <div className="cl-text">
              <p className="m-text">A flexible ring held between the hands or the knees. Short, focused classes for inner thighs, chest and arms, good after a long day at a desk.</p>
              <p className="cl-meta m-text-7">30 minutes · All levels · Up to 10 people</p>
            </div>
            <figure className="cl-photo">
              <img src="https://images.unsplash.com/photo-1715780463401-b9ef0567943e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGlsYXRlcyUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNTY3Nzk0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" width="5464" height="8192" alt="Hands pressing a black Pilates ring while seated on a reformer" loading="lazy" />
            </figure>
          </li>
        </ol>
      </div>
    </section>
  );
}
