import type { CSSProperties } from 'react';

/** move-in: four tilted step sheets that start as one pile and are dealt onto the wall (animation: scene:move-in-deal) */
export default function MoveIn() {
  return (
    <section id="move-in" data-8b-section="move-in">
      <div className="mv__head">
        <h2 className="m-text-6">Moving in takes one morning</h2>
        <p className="m-text">Four steps, and the first one happens on your sofa. Everything after it we can do for you.</p>
      </div>
      <ol className="mv__wall" data-8b-items=":scope > .mv__sheet" data-8b-fixed="4">
        <li className="mv__sheet m-surface" style={{ '--move-in-tilt': "-5" } as CSSProperties}>
          <p className="mv__step m-text-7">Step 1</p>
          {" "}
          <img className="mv__photo" src="https://images.unsplash.com/photo-1758523671413-cd178a883d6a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjV8fG1vdmluZyUyMGJveGVzfGVufDF8MHx8fDE3OTE0NDM2OTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" alt="A couple sitting among moving boxes, looking at a tablet together" width="1600" height="900" loading="lazy" />
          {" "}
          <h3 className="mv__name m-text-3">Book</h3>
          <p className="m-text">Choose a size and a date online. It takes four minutes and asks for no deposit.</p>
        </li>
        <li className="mv__sheet m-surface" style={{ '--move-in-tilt': "4" } as CSSProperties}>
          <p className="mv__step m-text-7">Step 2</p>
          {" "}
          <img className="mv__photo" src="https://images.unsplash.com/photo-1694715669993-ea0022b470f7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dmFuJTIwbG9hZGluZyUyMGJveGVzfGVufDF8MHx8fDE3OTE0NDM3NDh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" alt="A man wheeling stacked boxes from a white van" width="1600" height="1060" loading="lazy" />
          {" "}
          <h3 className="mv__name m-text-3">Load</h3>
          <p className="m-text">Our van and two movers come to you from £49 inside the M60, or bring your own car.</p>
        </li>
        <li className="mv__sheet m-surface" style={{ '--move-in-tilt': "-2.5" } as CSSProperties}>
          <p className="mv__step m-text-7">Step 3</p>
          {" "}
          <img className="mv__photo" src="https://images.unsplash.com/photo-1642756457381-930fdc1e2e2e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dmFuJTIwbG9hZGluZyUyMGJveGVzfGVufDF8MHx8fDE3OTE0NDM3NDh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="A man pushing a hand cart piled high with boxes" width="1600" height="1008" loading="lazy" />
          {" "}
          <h3 className="mv__name m-text-3">Roll</h3>
          <p className="m-text">Drive-up bays, flat trolleys and a goods lift to every floor. No stairs, no queue.</p>
        </li>
        <li className="mv__sheet m-surface" style={{ '--move-in-tilt': "6.5" } as CSSProperties}>
          <p className="mv__step m-text-7">Step 4</p>
          {" "}
          <img className="mv__photo" src="https://images.unsplash.com/photo-1729855637715-99192904aac5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2V5cyUyMGhhbmR8ZW58MXwxfHx8MTc5MTQ0Mzc1Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="A hand holding up a green key on a ring" width="1600" height="2240" loading="lazy" />
          {" "}
          <h3 className="mv__name m-text-3">Lock</h3>
          <p className="m-text">Your phone opens the gate and your door. Bring a padlock, or take one of ours for free.</p>
        </li>
      </ol>
    </section>
  );
}
