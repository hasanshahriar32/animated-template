/** principles: five promises in red serif in a two-column staircase of hairline cells, beside an intro and a link to fees (animation: scene:principles) */
export default function Principles() {
  return (
    <section id="principles" className="principles" data-8b-section="principles">
      <div className="principles__intro">
        <h2 className="m-text-3">Five promises, written into every engagement letter.</h2>
        <p className="m-text">We set them down in 2009 and have not needed to change a word. If we break one, the next month of work on your matter is on us.</p>
        {" "}
        <a className="m-link" href="#fees">How our fees work</a>
      </div>
      <ol className="principles__stair" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="promise">
          <h3 className="m-text-5">A partner answers.</h3>
          <p className="m-text-7">Every matter is led by a named partner whose direct line is printed on your letter, from the first call to the last invoice.</p>
        </li>
        <li className="promise">
          <h3 className="m-text-5">Fees before work.</h3>
          <p className="m-text-7">You approve a fixed or capped fee before we start. Any change reaches you in writing, with its reason, before it is spent.</p>
        </li>
        <li className="promise">
          <h3 className="m-text-5">Advice you can act on.</h3>
          <p className="m-text-7">A recommendation and the reasons for it, in plain English, never a memo of options to decode.</p>
        </li>
        <li className="promise">
          <h3 className="m-text-5">One working day.</h3>
          <p className="m-text-7">Every message gets a real answer within one working day, even when the answer is when we will know more.</p>
        </li>
        <li className="promise">
          <h3 className="m-text-5">The exit before the courtroom.</h3>
          <p className="m-text-7">We look for the settlement first. Most disputes we take on end with a letter, not a hearing.</p>
        </li>
      </ol>
    </section>
  );
}
