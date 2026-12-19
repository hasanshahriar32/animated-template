/** bench: four tradespeople as rows with name, trade, line and portrait on a dark ground (demo: metal, paint, trim, engines) (animation: scene:bench) */
export default function Bench() {
  return (
    <section id="bench" data-8b-section="bench" data-ground="dark">
      <div className="be__head">
        <h2 className="be__title m-text-3" data-8b-motion="ink">Four trades under one roof</h2>
        <p className="be__intro m-text-5" data-8b-motion="rise">Nothing leaves the building to be done somewhere else. The people who take your car apart are the people who put it back together.</p>
      </div>
      <ul className="be__list" data-8b-items="">
        <li className="be__row">
          <h3 className="be__name m-text-4">
            <span className="be__ink">Imran Qureshi</span>
          </h3>
          <p className="be__trade m-text-2">Metal</p>
          <p className="be__line m-text">Twenty-six years on the English wheel. Makes a front wing from a flat sheet in two days and sets door gaps to the thickness of a coin.</p>
          <figure className="be__ph">
            <img src="https://images.unsplash.com/photo-1604068105030-06d82bb48fd1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FyJTIwbWVjaGFuaWMlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNTU2ODk2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="Imran sitting in the workshop with his tools" width="3887" height="5830" loading="lazy" />
          </figure>
        </li>
        <li className="be__row">
          <h3 className="be__name m-text-4">
            <span className="be__ink">Owen Pryce</span>
          </h3>
          <p className="be__trade m-text-2">Paint</p>
          <p className="be__line m-text">Mixes every colour by hand and keeps a sprayed chip from every car he has painted since 2009, filed by paint code.</p>
          <figure className="be__ph">
            <img src="https://images.unsplash.com/photo-1564105389874-c94a26b6ccff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YXV0byUyMGJvZHklMjBwYWludGVyJTIwbWFza3xlbnwxfDB8fHwxNzkxNTU2OTAwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Owen in a white paint suit and mask in the spray shop" width="4368" height="2912" loading="lazy" />
          </figure>
        </li>
        <li className="be__row">
          <h3 className="be__name m-text-4">
            <span className="be__ink">Maggie Hale</span>
          </h3>
          <p className="be__trade m-text-2">Trim</p>
          <p className="be__line m-text">Leather, Wilton and hood cloth, cut from the old pieces as patterns and stitched on a machine older than most of the cars.</p>
          <figure className="be__ph">
            <img src="https://images.unsplash.com/photo-1564597200708-136460b32b8c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHVwaG9sc3RlcmVyJTIwYXQlMjB3b3JrfGVufDF8MHx8fDE3OTE1NTY4OTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Maggie at her sewing machine in the trim shop" width="6016" height="4016" loading="lazy" />
          </figure>
        </li>
        <li className="be__row">
          <h3 className="be__name m-text-4">
            <span className="be__ink">Dan Ellery</span>
          </h3>
          <p className="be__trade m-text-2">Engines</p>
          <p className="be__line m-text">Builds each engine on the bench and runs it on the dyno before it goes anywhere near a car. Writes every figure into the build book.</p>
          <figure className="be__ph">
            <img src="https://images.unsplash.com/photo-1645445511761-01834d53205b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FyJTIwbWVjaGFuaWMlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNTU2ODk2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="Dan working underneath a car in black and white" width="3752" height="5628" loading="lazy" />
          </figure>
        </li>
      </ul>
    </section>
  );
}
