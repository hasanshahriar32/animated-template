/** kit: the kit that comes with every course: a photo with six items around it, each with a name and a note (animation: scene:kit-unpack) */
export default function Kit() {
  return (
    <section id="kit" className="l-grid" data-8b-section="kit" aria-labelledby="kit-title">
      <div className="kt-head">
        <h2 className="m-text-2" id="kit-title">The kit comes with the course</h2>
        <p className="kt-intro m-text">Every place includes a kit you keep when the term ends. Bring nothing but your hands.</p>
      </div>
      <div className="kt-stage" data-8b-items="" data-8b-fixed="6">
        <figure className="kt-photo m-surface" data-8b-box="kit-photo@section">
          <div className="m-surface__photo">
            <img src="https://images.unsplash.com/photo-1760214111002-9408855fbc9b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNhbGxpZ3JhcGh5JTIwcHJhY3RpY2UlMjBzaGVldHxlbnwxfDB8fHwxNzkxNDcxMTQ2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A calligraphy kit laid out on a table: ink bottle, nibs, a pen holder, an exemplar book and practice sheets" width="1600" height="1067" loading="lazy" decoding="async" />
          </div>
        </figure>
        <div className="kt-item" data-8b-box="kit-item">
          <span className="kt-name m-text-3">nibs &amp; holders</span>
          <p className="kt-note m-text">A straight holder, an oblique holder and six nibs from 3.8 mm down to fine.</p>
        </div>
        <div className="kt-item" data-8b-box="kit-item">
          <span className="kt-name m-text-3">two inks</span>
          <p className="kt-note m-text">Walnut ink for practice, and a black that stays sharp for finished work.</p>
        </div>
        <div className="kt-item" data-8b-box="kit-item">
          <span className="kt-name m-text-3">layout pads</span>
          <p className="kt-note m-text">Smooth 90 gsm sheets thin enough to see the guidelines through.</p>
        </div>
        <div className="kt-item" data-8b-box="kit-item">
          <span className="kt-name m-text-3">guide sheets</span>
          <p className="kt-note m-text">Printed slant and x-height guides for every hand we teach.</p>
        </div>
        <div className="kt-item" data-8b-box="kit-item">
          <span className="kt-name m-text-3">brushes</span>
          <p className="kt-note m-text">One big round for brush and ink, two fine ones for washes.</p>
        </div>
        <div className="kt-item" data-8b-box="kit-item">
          <span className="kt-name m-text-3">pencil roll</span>
          <p className="kt-note m-text">HB to 6B, a putty rubber and a knife to sharpen them properly.</p>
        </div>
      </div>
    </section>
  );
}
