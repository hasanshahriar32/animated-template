/** process: a working week of five day columns, Monday to Friday, with a stack of photos travelling across them (animation: scene:process-week) */
export default function Process() {
  return (
    <section id="process" className="process" data-8b-section="process">
      <div className="process__head">
        <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
          <span className="m-cap__bracket" aria-hidden="true">[</span>
          <span className="m-cap__label">Five days</span>
          <span className="m-cap__bracket" aria-hidden="true">]</span>
        </p>
        <h2 className="m-text-2 process__title">A working week for one car.</h2>
        <p className="m-text process__intro">A full treatment runs Monday to Friday. At the end of each day you get a photo and the readings, so you know where the car is without having to ask.</p>
      </div>
      <div className="process__track">
        <div className="process__stage">
          <ol className="process__days" data-8b-items=":scope > .process__day">
            <li className="process__day">
              <figure className="process__shot">
                <img src="https://images.unsplash.com/photo-1622329821376-a19fd6002562?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZGV0YWlsZXIlMjBpbnNwZWN0aW5nJTIwY2FyJTIwcGFpbnQlMjBsaWdodHxlbnwxfDB8fHwxNzkxMzgxMDQyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="A detailer leaning over a black car with an inspection lamp" width="1600" height="1200" loading="lazy" />
              </figure>
              <p className="m-text-3 process__dow">Monday</p>
              <h3 className="m-text-4">Inspect and measure</h3>
              <p className="m-text process__text">Lamps, gauge and notes. Every chip, scratch and respray is photographed and agreed with you before we start.</p>
            </li>
            <li className="process__day">
              <figure className="process__shot">
                <img src="https://images.unsplash.com/photo-1605164598708-25701594473e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FyJTIwc25vdyUyMGZvYW0lMjB3YXNofGVufDF8MHx8fDE3OTEzODEwNDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A car covered in thick white snow foam inside a wash bay" width="1600" height="1067" loading="lazy" />
              </figure>
              <p className="m-text-3 process__dow">Tuesday</p>
              <h3 className="m-text-4">Wash and decontaminate</h3>
              <p className="m-text process__text">Snow foam, a two-bucket wash, iron fallout and tar dissolved, then clay on every panel until the paint feels like glass.</p>
            </li>
            <li className="process__day">
              <figure className="process__shot">
                <img src="https://images.unsplash.com/photo-1658244546876-d82cbf1a1c9e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2FyJTIwcG9saXNoaW5nJTIwbWFjaGluZSUyMGRldGFpbGluZ3xlbnwxfDB8fHwxNzkxMzgxMDE4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A polisher pressed to the dark bonnet of a car beside its headlight" width="1600" height="1067" loading="lazy" />
              </figure>
              <p className="m-text-3 process__dow">Wednesday</p>
              <h3 className="m-text-4">Correct</h3>
              <p className="m-text process__text">Compound and polish, panel by panel, re-reading the gauge as we go. The day ends with a look under every lamp.</p>
            </li>
            <li className="process__day">
              <figure className="process__shot">
                <img src="https://images.unsplash.com/photo-1657658482808-38205fc2e506?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZGV0YWlsZXIlMjBpbnNwZWN0aW5nJTIwY2FyJTIwcGFpbnQlMjBsaWdodHxlbnwxfDB8fHwxNzkxMzgxMDQyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A gloved hand levelling coating on the front of a white car" width="1600" height="1067" loading="lazy" />
              </figure>
              <p className="m-text-3 process__dow">Thursday</p>
              <h3 className="m-text-4">Coat</h3>
              <p className="m-text process__text">A panel wipe, then two layers of ceramic, levelled by hand and cured under infrared overnight.</p>
            </li>
            <li className="process__day">
              <figure className="process__shot">
                <img src="https://images.unsplash.com/photo-1667159590280-095fe9314f4e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dmludGFnZSUyMGNhciUyMHN0dWRpb3xlbnwxfDB8fHwxNzkxMzgxMDQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" alt="A finished black muscle car gleaming against a dark studio backdrop" width="1600" height="900" loading="lazy" />
              </figure>
              <p className="m-text-3 process__dow">Friday</p>
              <h3 className="m-text-4">Finish and hand over</h3>
              <p className="m-text process__text">Glass, wheels and cabin, a last look under the lamps, and the keys handed back with the readings and an aftercare kit.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
