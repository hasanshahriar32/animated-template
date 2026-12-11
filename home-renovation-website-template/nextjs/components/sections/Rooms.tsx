import type { CSSProperties } from 'react';

/** rooms: six services as the rooms of one floor plan, with door arcs and pencil labels (demo: refurbishment, cellar, kitchens, extensions, lofts, bathrooms) (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rm-head">
        <h2 id="rooms-title" className="m-text-3">What we build, room by room</h2>
        <p className="m-text">Most of our houses are Edwardian terraces and 1930s semis. We know their walls, their floors and their quirks, and we plan every room as part of the whole house.</p>
      </div>
      <div className="rm-plan" data-8b-items=":scope > .rm-room" data-8b-fixed="6">
        <article className="rm-room rm-room--front" style={{ '--rooms-dx': "-3", '--rooms-dy': "-2" } as CSSProperties}>
          <h3 className="m-text-4">Whole-house refurbishment</h3>
          <p className="m-text-5">Rewiring, heating, plaster, sash windows and joinery for older houses, done in an order that keeps one room liveable.</p>
          {" "}
          <svg className="rm-door rm-door--b" viewBox="0 0 46 46" aria-hidden="true">
            <path d="M44 2V44H2" />
            <path d="M44 2A42 42 0 0 0 2 44" />
          </svg>
        </article>
        <article className="rm-room rm-room--cellar" style={{ '--rooms-dx': "-3", '--rooms-dy': "2" } as CSSProperties}>
          <h3 className="m-text-4">Cellar conversions</h3>
          <p className="m-text-5">Tanking, damp-proofing and a light well: a dry room under your feet.</p>
        </article>
        <article className="rm-room rm-room--kitchen" style={{ '--rooms-dx': "0", '--rooms-dy': "-3" } as CSSProperties}>
          <h3 className="m-text-4">Kitchens</h3>
          <p className="m-text-5">Layouts drawn around how you cook, then units, worktops, plumbing and electrics under one contract.</p>
          {" "}
          <svg className="rm-door rm-door--t" viewBox="0 0 46 46" aria-hidden="true">
            <path d="M44 2V44H2" />
            <path d="M44 2A42 42 0 0 0 2 44" />
          </svg>
        </article>
        <article className="rm-room rm-room--extension" style={{ '--rooms-dx': "3", '--rooms-dy': "-2" } as CSSProperties}>
          <h3 className="m-text-4">Rear and side-return extensions</h3>
          <p className="m-text-5">Steel, a glass roof and wide doors to the garden: the kitchen-diner the house never had.</p>
        </article>
        <article className="rm-room rm-room--loft" style={{ '--rooms-dx': "2", '--rooms-dy': "3" } as CSSProperties}>
          <h3 className="m-text-4">Loft conversions</h3>
          <p className="m-text-5">Dormers, a proper staircase and an en-suite.</p>
        </article>
        <article className="rm-room rm-room--bath" style={{ '--rooms-dx': "4", '--rooms-dy': "2" } as CSSProperties}>
          <h3 className="m-text-4">Bathrooms</h3>
          <p className="m-text-5">Moved, enlarged or simply done properly.</p>
        </article>
      </div>
      <div className="rm-legend">
        <p className="m-note" data-8b-motion="pencil">← street side</p>
        <p className="m-note" data-8b-motion="pencil">a typical terrace, ground floor and loft</p>
        <p className="m-note" data-8b-motion="pencil">garden side →</p>
      </div>
    </section>
  );
}
