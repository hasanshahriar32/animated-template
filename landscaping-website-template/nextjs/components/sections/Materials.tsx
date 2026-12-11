/** materials: five rows of local materials with a small photo, a line and how far it comes from */
export default function Materials() {
  return (
    <section id="materials" data-8b-section="materials" aria-labelledby="materials-title">
      <div className="l-head">
        <h2 className="m-text-3" id="materials-title" data-8b-motion="rise" data-8b-split="lines">What we build with</h2>
        <p className="m-text-5">Nothing travels further than it has to. Most of what goes into a loam garden comes from within thirty miles of it.</p>
      </div>
      <ul className="mt__list" data-8b-items=":scope > .mt__row">
        <li className="mt__row">
          <div className="mt__thumb" data-8b-motion="plot">
            <img src="https://images.unsplash.com/photo-1725473777564-101b802f8b42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZmxpbnQlMjB3YWxsfGVufDF8MHx8fDE3OTE0MTA2ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="A wall of knapped flints set in lime mortar" width="6240" height="4160" loading="lazy" />
          </div>
          <h3 className="m-text-6">Knapped flint</h3>
          <p className="m-text">For walls and edging, from Downland farms and the rubble of old barns.</p>
          <p className="m-text-4 mt__from">Within 8 miles</p>
        </li>
        <li className="mt__row">
          <div className="mt__thumb" data-8b-motion="plot">
            <img src="https://images.unsplash.com/photo-1599004082088-dd8261d80bdc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b2FrJTIwdGltYmVyfGVufDF8MHx8fDE3OTE0MTA2ODd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="Sawn oak beams stacked side by side" width="6000" height="4000" loading="lazy" />
          </div>
          <h3 className="m-text-6">Sussex oak</h3>
          <p className="m-text">Green oak for raised beds, benches and pergolas, left to silver with age.</p>
          <p className="m-text-4 mt__from">Within 22 miles</p>
        </li>
        <li className="mt__row">
          <div className="mt__thumb" data-8b-motion="plot">
            <img src="https://images.unsplash.com/photo-1646385916686-9952380523d2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHJlY2xhaW1lZCUyMGJyaWNrfGVufDF8MHx8fDE3OTE0MTA2ODh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="Weathered red bricks in an old wall" width="3023" height="2268" loading="lazy" />
          </div>
          <h3 className="m-text-6">Reclaimed brick</h3>
          <p className="m-text">Paths and low walls in bricks saved from local demolitions, cleaned by hand.</p>
          <p className="m-text-4 mt__from">Within 30 miles</p>
        </li>
        <li className="mt__row">
          <div className="mt__thumb" data-8b-motion="plot">
            <img src="https://images.unsplash.com/photo-1716903282677-3a1b5c936b41?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29tcG9zdHxlbnwxfDB8fHwxNzkxNDEwNjg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" alt="Wooden compost bays filled with garden clippings" width="4000" height="2252" loading="lazy" />
          </div>
          <h3 className="m-text-6">Our own compost</h3>
          <p className="m-text">Three bays at the yard turn every clipping we take away into next year's mulch.</p>
          <p className="m-text-4 mt__from">At our yard</p>
        </li>
        <li className="mt__row">
          <div className="mt__thumb" data-8b-motion="plot">
            <img src="https://images.unsplash.com/photo-1776757979931-73fc57866fed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z3JhdmVsJTIwcGF0aCUyMGdhcmRlbnxlbnwxfDB8fHwxNzkxNDEwNjg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=190&q=60" alt="A pale gravel path curving between low planting and a tall hedge" width="6000" height="4500" loading="lazy" />
          </div>
          <h3 className="m-text-6">Hoggin and gravel</h3>
          <p className="m-text">Paths that let rain through, bound with clay instead of cement.</p>
          <p className="m-text-4 mt__from">Within 25 miles</p>
        </li>
      </ul>
    </section>
  );
}
