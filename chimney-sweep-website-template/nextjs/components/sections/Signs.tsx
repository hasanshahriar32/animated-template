/** signs: six warning signs as short two-tone statements with a note under each, beside a heading that stays in view */
export default function Signs() {
  return (
    <section id="signs" className="signs" data-8b-section="signs">
      <div className="wrap signs__inner">
        <div className="signs__head">
          <h2 className="m-text-3 signs__title" data-8b-motion="rise" data-8b-enter="90%">Six ways a chimney asks for a sweep</h2>
          <p className="m-text-6 signs__lead" data-8b-motion="rise" data-8b-enter="90%">None of them is an emergency yet. All of them are cheaper to deal with in September than in January.</p>
        </div>
        <ul className="signs__list" data-8b-items="">
          <li className="signs__item" data-8b-motion="rise" data-8b-enter="90%">
            <p className="m-text-7 signs__sign">A campfire smell <span className="m-text-7__soft">that hangs in the room on damp days.</span></p>
            <p className="m-text signs__note">Creosote in the flue soaks up moisture and breathes it back into the house.</p>
          </li>
          <li className="signs__item" data-8b-motion="rise" data-8b-enter="90%">
            <p className="m-text-7 signs__sign">Smoke rolling out <span className="m-text-7__soft">of the firebox instead of up.</span></p>
            <p className="m-text signs__note">A narrowed or blocked flue cannot pull the smoke away as fast as the fire makes it.</p>
          </li>
          <li className="signs__item" data-8b-motion="rise" data-8b-enter="90%">
            <p className="m-text-7 signs__sign">Black flakes <span className="m-text-7__soft">on the hearth or the damper.</span></p>
            <p className="m-text signs__note">Glazed creosote is cracking off the liner, and it is the fuel of a chimney fire.</p>
          </li>
          <li className="signs__item" data-8b-motion="rise" data-8b-enter="90%">
            <p className="m-text-7 signs__sign">A fire that sulks, <span className="m-text-7__soft">slow to catch and quick to die.</span></p>
            <p className="m-text signs__note">Weak draw usually means a restriction, a cold flue or a cap clogged with soot.</p>
          </li>
          <li className="signs__item" data-8b-motion="rise" data-8b-enter="90%">
            <p className="m-text-7 signs__sign">Scratching or chirping <span className="m-text-7__soft">above the damper in spring.</span></p>
            <p className="m-text signs__note">Birds and squirrels nest in uncapped flues. We move them out humanely and cap the top.</p>
          </li>
          <li className="signs__item" data-8b-motion="rise" data-8b-enter="90%">
            <p className="m-text-7 signs__sign">A year since the last sweep, <span className="m-text-7__soft">or about two cords of wood.</span></p>
            <p className="m-text signs__note">Fire codes call for a yearly inspection, even for a fireplace you only light at Christmas.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
