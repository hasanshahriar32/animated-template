/** services: a board of four photo beds (Design, Build, Plant, Tend) whose seams slide so each takes the board in turn (animation: scene:services) */
export default function Services() {
  return (
    <section id="services" data-8b-section="services" aria-labelledby="services-title">
      <div className="l-head">
        <h2 className="m-text-3" id="services-title" data-8b-motion="rise" data-8b-split="lines">How a garden gets made</h2>
        <p className="m-text-5">Four stages and one team. The people who draw your plan are the people who lay the path, set out the plants and come back to cut the meadow in August.</p>
      </div>
      <div className="sv__stage">
        <div className="sv__board" data-8b-items=":scope > .sv__bed" data-8b-fixed="4">
          <article className="sv__bed sv__bed--1">
            <img className="sv__img" src="https://images.unsplash.com/photo-1599110906632-28d25094470f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z2FyZGVuJTIwZGVzaWduJTIwcGxhbiUyMHNrZXRjaHxlbnwxfDB8fHwxNzkxNDEwNjY1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=860&q=60" alt="A hand-coloured garden plan with round beds, trees and winding paths" width="4896" height="3264" loading="lazy" />
            {" "}
            <div className="sv__card">
              <h3 className="sv__name m-text-6"><span className="sv__step">01</span>Design</h3>
              <p className="sv__text m-text">Survey, scaled plan and a planting list made for your soil and light.</p>
            </div>
          </article>
          <article className="sv__bed sv__bed--2">
            <img className="sv__img" src="https://images.unsplash.com/photo-1622743057549-4532e4b49633?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGF5aW5nJTIwc3RvbmUlMjBnYXJkZW4lMjBwYXRofGVufDF8MHx8fDE3OTE0MTA2NjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=860&q=60" alt="Stone slabs being laid on sand between timber edging for a new garden path" width="5184" height="3456" loading="lazy" />
            {" "}
            <div className="sv__card">
              <h3 className="sv__name m-text-6"><span className="sv__step">02</span>Build</h3>
              <p className="sv__text m-text">Paths, walls and ponds laid by our own crew from local materials.</p>
            </div>
          </article>
          <article className="sv__bed sv__bed--3">
            <img className="sv__img" src="https://images.unsplash.com/photo-1782386963665-b83ce1d6752e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBsYW50aW5nJTIwc2VlZGxpbmdzJTIwZ2FyZGVufGVufDF8MHx8fDE3OTE0MTA2NzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=860&q=60" alt="Gloved hands firming a young plant into dark soil beside a trowel" width="8076" height="5387" loading="lazy" />
            {" "}
            <div className="sv__card">
              <h3 className="sv__name m-text-6"><span className="sv__step">03</span>Plant</h3>
              <p className="sv__text m-text">Peat-free, Sussex-grown plants, set out by the people who chose them.</p>
            </div>
          </article>
          <article className="sv__bed sv__bed--4">
            <img className="sv__img" src="https://images.unsplash.com/photo-1680124744811-f779e4ad6985?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cHJ1bmluZyUyMGdhcmRlbiUyMHNoZWFycyUyMGhlZGdlfGVufDF8MHx8fDE3OTE0MTA2Njd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=860&q=60" alt="Secateurs pruning a rose stem among fresh green leaves" width="4272" height="2848" loading="lazy" />
            {" "}
            <div className="sv__card">
              <h3 className="sv__name m-text-6"><span className="sv__step">04</span>Tend</h3>
              <p className="sv__text m-text">Seasonal visits that edit, prune and feed, so the garden keeps improving.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
