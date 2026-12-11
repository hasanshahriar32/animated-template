/** fifty: one class in order: six blocks on a held track under a minute rail from 0 to 50 (demo: warm-up, legs, arms, centre, length, release) (animation: scene:fifty) */
export default function Fifty() {
  return (
    <section id="fifty" data-8b-section="fifty" aria-labelledby="fifty-title">
      <div className="fi-stage">
        <header className="fi-head">
          <h2 className="m-text-3" id="fifty-title">Fifty minutes, in order</h2>
          <p className="m-text">Every class follows the same arc, so your body learns its shape and your attention can stay on the work instead of on what comes next.</p>
        </header>
        <div className="fi-rail" aria-hidden="true">
          <ol className="fi-rail__ticks m-text-7">
            <li>0</li>
            <li>10</li>
            <li>20</li>
            <li>30</li>
            <li>40</li>
            <li>50 min</li>
          </ol>
          {" "}
          <span className="fi-rail__line" />
          <span className="fi-rail__fill" />
          <span className="fi-rail__dot" />
        </div>
        <ol className="fi-track" data-8b-items=":scope > li">
          <li className="fi-block fi-block--text m-surface" data-from="0" data-to="5">
            <svg className="m-glyph" viewBox="0 0 32 32" aria-hidden="true">
              <path d="M16 3.5v25M5.2 9.75l21.6 12.5M5.2 22.25l21.6-12.5" />
            </svg>
            {" "}
            <div className="fi-copy">
              <p className="fi-time m-text-7">Minutes 0 to 5</p>
              <h3 className="m-text-4">The Hundred</h3>
              <p className="m-text">Arm beats on the breath, in for five and out for five, to warm the trunk and find the centre before anything moves.</p>
            </div>
          </li>
          <li className="fi-block m-surface" data-from="5" data-to="12">
            <figure>
              <img src="https://images.unsplash.com/photo-1747239069226-55382c570116?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGlsYXRlcyUyMHJlZm9ybWVyfGVufDF8MXx8fDE3OTE1Njc3NjZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" width="3761" height="5320" alt="A woman lying on a reformer with both legs raised straight up in the straps" loading="lazy" />
            </figure>
            <p className="fi-time m-text-7">Minutes 5 to 12</p>
            <h3 className="m-text-4">Feet and legs</h3>
            <p className="m-text">Feet on the bar, then in the straps: legs warmed and lined up before they carry any load.</p>
          </li>
          <li className="fi-block m-surface" data-from="12" data-to="22">
            <figure>
              <img src="https://images.unsplash.com/photo-1747237602396-20cb5331ee7b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGlsYXRlcyUyMHJlZm9ybWVyfGVufDF8MXx8fDE3OTE1Njc3NjZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" width="3761" height="5320" alt="A woman kneeling on a reformer carriage pulling a strap back past her hip" loading="lazy" />
            </figure>
            <p className="fi-time m-text-7">Minutes 12 to 22</p>
            <h3 className="m-text-4">Arms in straps</h3>
            <p className="m-text">Kneeling and seated work that opens the chest and gives the shoulders a job they rarely get.</p>
          </li>
          <li className="fi-block m-surface" data-from="22" data-to="32">
            <figure>
              <img src="https://images.unsplash.com/photo-1747240549807-fc3962949818?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGlsYXRlcyUyMHJlZm9ybWVyJTIwY2xhc3N8ZW58MXwwfHx8MTc5MTU2Nzc2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" width="6188" height="4375" alt="A woman holding a long plank between the reformer frame and the carriage" loading="lazy" />
            </figure>
            <p className="fi-time m-text-7">Minutes 22 to 32</p>
            <h3 className="m-text-4">Centre</h3>
            <p className="m-text">Planks, curls and the long stretch: the heaviest ten minutes, taken slowly and counted out loud.</p>
          </li>
          <li className="fi-block m-surface" data-from="32" data-to="42">
            <figure>
              <img src="https://images.unsplash.com/photo-1747240031720-dced770be260?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGlsYXRlcyUyMHJlZm9ybWVyJTIwY2xhc3N8ZW58MXwwfHx8MTc5MTU2Nzc2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" width="6188" height="4375" alt="A woman in a side plank on the reformer reaching her top arm to the ceiling" loading="lazy" />
            </figure>
            <p className="fi-time m-text-7">Minutes 32 to 42</p>
            <h3 className="m-text-4">Length</h3>
            <p className="m-text">Side work and long reaches that lengthen everything the centre block just shortened.</p>
          </li>
          <li className="fi-block fi-block--text m-surface" data-from="42" data-to="50">
            <svg className="m-glyph" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="12" />
              <circle cx="16" cy="11.5" r="4.6" fill="currentColor" stroke="none" />
            </svg>
            {" "}
            <div className="fi-copy">
              <p className="fi-time m-text-7">Minutes 42 to 50</p>
              <h3 className="m-text-4">Release</h3>
              <p className="m-text">The spine rolled down one bone at a time, breath back to normal, nothing rushed on the way out of the door.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
