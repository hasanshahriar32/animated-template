/** reading: the medical director's portrait, a statement that fills as you read and four promises */
export default function Reading() {
  return (
    <section id="reading" data-8b-section="reading">
      <div className="rd__grid">
        <figure className="rd__portrait">
          <div className="rd__frame">
            <img data-8b-motion="drift" src="https://images.unsplash.com/photo-1736289173074-df6009da27c9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZG9jdG9yJTIwcG9ydHJhaXQlMjB3b21hbnxlbnwxfDF8fHwxNzkxNDcxMTY3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=610&q=60" alt="Dr Leila Haddad in a white coat, arms folded, smiling" width="1280" height="1600" loading="lazy" />
          </div>
          <figcaption className="rd__caption">
            <span className="m-text-5">Dr Leila Haddad</span>
            <span className="m-text-4">Medical director, a GP for fourteen years</span>
          </figcaption>
        </figure>
        <div className="rd__text">
          <p className="m-text-2 rd__statement" data-8b-motion="ink" data-8b-split="words">A number on its own is a rumour. Every Ferrin report is read by a GP who writes to you in plain words: what is fine, what to watch and what to do next.</p>
          <ul className="rd__promises" data-8b-items="">
            <li className="rd__promise">
              <h3 className="m-text-5">A note on every report</h3>
              <p className="m-text">Written for you, not for another doctor, before the results are released.</p>
            </li>
            <li className="rd__promise">
              <h3 className="m-text-5">Every draw side by side</h3>
              <p className="m-text">Each marker is shown against your earlier results, so a slow drift is caught early.</p>
            </li>
            <li className="rd__promise">
              <h3 className="m-text-5">Flags explained</h3>
              <p className="m-text">Out of range never just turns red. You get the likely reason and the next step.</p>
            </li>
            <li className="rd__promise">
              <h3 className="m-text-5">A call when it matters</h3>
              <p className="m-text">If something needs attention, the GP who read it phones you the same day.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
