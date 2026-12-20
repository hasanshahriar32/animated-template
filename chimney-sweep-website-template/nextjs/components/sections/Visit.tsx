/** visit: a held soot stage with the four steps of a visit as nested frames, then a photo of a clear sky; a grid of cards without the motion (animation: scene:flue) */
export default function Visit() {
  return (
    <section id="visit" className="visit" data-8b-section="visit">
      <div className="visit__track">
        <div className="visit__stage">
          <div className="wrap visit__intro">
            <h2 className="m-text-3 visit__title">One visit, about an hour, from hearth to cap</h2>
            <p className="m-text-6 visit__lead">What happens between the knock on the door and the report on your kitchen table.</p>
          </div>
          <ol className="wrap visit__steps" data-8b-items="" data-8b-fixed="4">
            <li className="visit__step">
              <div className="visit__card">
                <p className="m-text-5 visit__num">Step 1</p>
                <h3 className="m-text-4 visit__name">Sheets down, hearth sealed</h3>
                <p className="m-text visit__text">Drop cloths from the door to the hearth, the firebox taped shut behind plastic, and a HEPA vacuum running before a brush goes in.</p>
              </div>
            </li>
            <li className="visit__step">
              <div className="visit__card">
                <p className="m-text-5 visit__num">Step 2</p>
                <h3 className="m-text-4 visit__name">Brushed from the bottom up</h3>
                <p className="m-text visit__text">Rotary rods spin a brush up the flue one section at a time, while the vacuum pulls the loosened soot down and out of the house.</p>
              </div>
            </li>
            <li className="visit__step">
              <div className="visit__card">
                <p className="m-text-5 visit__num">Step 3</p>
                <h3 className="m-text-4 visit__name">A camera up the flue</h3>
                <p className="m-text visit__text">A camera on the rods films every liner joint, the smoke shelf and the crown. You watch it with us on a tablet, in the room.</p>
              </div>
            </li>
            <li className="visit__step">
              <div className="visit__card">
                <p className="m-text-5 visit__num">Step 4</p>
                <h3 className="m-text-4 visit__name">A signed report, a clean hearth</h3>
                <p className="m-text visit__text">Photos, findings and what can safely wait, in writing before we leave, with the date your next sweep falls due.</p>
              </div>
            </li>
          </ol>
          <div className="wrap visit__last">
            <figure className="m-frame visit__sky">
              <img src="https://images.unsplash.com/photo-1759244565827-4e327e3fbf88?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cm9vZnRvcHMlMjBjaGltbmV5cyUyMGR1c2t8ZW58MXwwfHx8MTc5MTQ3NDU4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" alt="A swept chimney and a television antenna against a clear blue sky" width="6000" height="4000" loading="lazy" />
            </figure>
            <p className="m-text-6 visit__end">Then the flue draws like new, and the only thing we leave behind is the report.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
