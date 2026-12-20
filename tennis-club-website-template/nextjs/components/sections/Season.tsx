/** season: six month cards in a three-column grid that closes up from staggered heights (animation: scene:season) */
export default function Season() {
  return (
    <section id="season" data-8b-section="season" aria-labelledby="season-title">
      <div className="l-head">
        <h2 className="m-text-2" id="season-title">A year on the brick</h2>
        <p className="m-text">Clay sets the calendar. The courts are rebuilt every spring and rested every winter; everything else fits around them.</p>
      </div>
      <ol className="ss-grid" data-8b-items="">
        <li className="ss-card">
          <p className="m-text-3">March</p>
          <div>
            <h3 className="m-text-5">Top-dressing</h3>
            <p className="m-text">Two tonnes of fresh brick dust raked into every outdoor court, then a week of rolling.</p>
          </div>
        </li>
        <li className="ss-card">
          <p className="m-text-3">April</p>
          <div>
            <h3 className="m-text-5">Opening day</h3>
            <p className="m-text">First balls at nine, the committee's doubles at noon, and no joining fee all month.</p>
          </div>
        </li>
        <li className="ss-card">
          <p className="m-text-3">May to August</p>
          <div>
            <h3 className="m-text-5">Summer ladder</h3>
            <p className="m-text">Challenge anyone up to two rungs above you. The ladder resets on the longest day.</p>
          </div>
        </li>
        <li className="ss-card">
          <p className="m-text-3">July</p>
          <div>
            <h3 className="m-text-5">Club championships</h3>
            <p className="m-text">Nine days, five events, finals on The Chimney with the grass bank full.</p>
          </div>
        </li>
        <li className="ss-card">
          <p className="m-text-3">September</p>
          <div>
            <h3 className="m-text-5">Floodlit league</h3>
            <p className="m-text">The Yard's lights go on at six. Four divisions, one evening a week, until March.</p>
          </div>
        </li>
        <li className="ss-card">
          <p className="m-text-3">November to February</p>
          <div>
            <h3 className="m-text-5">Under the roof</h3>
            <p className="m-text">The brick rests under covers while the Drying Shed runs from seven in the morning to ten at night.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
