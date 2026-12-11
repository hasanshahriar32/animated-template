/** method: heading, two ink discs, a photo and three printing rules */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" className="method">
      <div className="method__grid">
        <h2 className="m-text-2 method__title" data-8b-motion="register">two inks, no excuses</h2>
        <div className="method__inks" aria-hidden="true">
          <span className="method__disc method__disc--one" />
          <span className="method__disc method__disc--two" />
        </div>
        <div className="m-print method__photo" data-8b-motion="ink">
          <img className="m-print__img" src="https://images.unsplash.com/photo-1790949242560-44106f36b0f1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cHJpbnQlMjBzdHVkaW8lMjB3b3Jrc2hvcHxlbnwxfDB8fHwxNzkxMjk5MTAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1050&amp;q=60" alt="Rubber stamps, ink and cut paper on a cutting mat" width="1600" height="1081" loading="lazy" />
        </div>
        <div className="method__copy">
          <p className="m-text-4">Every job starts with one rule: two inks, one paper.</p>
          <p className="m-text">Limits force decisions. Which word is loud, which line stays quiet, where the second ink lands. A two-colour identity looks deliberate on a phone and on a bus shelter, and it costs less to print.</p>
          <ol className="method__rules" data-8b-motion="feed" data-8b-items=":scope > *">
            <li>
              <span className="m-text-6">one paper per job</span>
              <span className="m-text">Chosen before the first sketch, so every layout is drawn for its real colour and grain.</span>
            </li>
            <li>
              <span className="m-text-6">two inks, picked together</span>
              <span className="m-text">The second ink is decided with the first, never added at the end to brighten things up.</span>
            </li>
            <li>
              <span className="m-text-6">misregistration stays</span>
              <span className="m-text">When the drums drift a millimetre, we keep it. It is the proof that a person printed this.</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
