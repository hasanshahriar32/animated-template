import type { CSSProperties } from 'react';

/** academy: three coaches on cards at stepped heights, then the junior academy with a photo, a list and a button (demo: head coach, chief mechanic, academy lead) */
export default function Academy() {
  return (
    <section id="academy" className="section ac" data-8b-section="academy" aria-labelledby="academy-title">
      <div className="ac__head wrap">
        <h2 className="m-text-2" id="academy-title">Coaches and the junior academy</h2>
        <p className="m-text">The people who set the karts up and tell you, kindly, where the half second went.</p>
      </div>
      <ul className="ac__stairs wrap" data-8b-items="">
        <li className="ac__coach m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0s" } as CSSProperties} data-8b-enter="92%">
          <figure className="ac__photo m-photo" data-8b-motion="wedge">
            <img src="https://images.unsplash.com/photo-1652315537238-c8d2940ebbbe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjByYWNpbmclMjBzdWl0JTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ2NjYzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A woman in a black race suit with her arms folded, lit by patterned light" width="4000" height="6000" loading="lazy" />
          </figure>
          <h3 className="m-text-3">Rosa Adeyemi</h3>
          <p className="m-text-4">Head coach</p>
          <p className="m-text">Former national kart champion. Watches your lines from the deck and tells you exactly which corner owes you time.</p>
        </li>
        <li className="ac__coach m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0.08s" } as CSSProperties} data-8b-enter="92%">
          <figure className="ac__photo m-photo" data-8b-motion="wedge">
            <img src="https://images.unsplash.com/photo-1664263706365-a5512e38be67?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWVjaGFuaWMlMjBwb3J0cmFpdCUyMHdvcmtzaG9wfGVufDF8MXx8fDE3OTE0NjY2Mzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A mechanic looking up at the underside of a vehicle in a workshop" width="4000" height="6000" loading="lazy" />
          </figure>
          <h3 className="m-text-3">Mick Tanner</h3>
          <p className="m-text-4">Chief mechanic</p>
          <p className="m-text">Keeps forty-two karts tuned so that every one of them laps within a tenth of the others.</p>
        </li>
        <li className="ac__coach m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0.16s" } as CSSProperties} data-8b-enter="92%">
          <figure className="ac__photo m-photo" data-8b-motion="wedge">
            <img src="https://images.unsplash.com/photo-1643653855688-0e8c7a850371?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8eW91bmclMjB3b21hbiUyMGhlbG1ldCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NjY2NDJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="A young woman fastening the strap of an open-face helmet" width="5304" height="7952" loading="lazy" />
          </figure>
          <h3 className="m-text-3">Lena Vogt</h3>
          <p className="m-text-4">Academy lead</p>
          <p className="m-text">Runs Saturday mornings for our junior drivers, from their first laps to their first race licence.</p>
        </li>
      </ul>
      <div className="ac__junior wrap">
        <figure className="ac__junior-photo m-photo" data-8b-motion="wedge">
          <img src="https://images.unsplash.com/photo-1585099750881-24be4ba1a998?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z28lMjBrYXJ0JTIwaGVsbWV0fGVufDF8MHx8fDE3OTE0NjY1NDN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="A young racer in a teal helmet driving a race kart past a blurred grass verge" width="5184" height="3456" loading="lazy" />
        </figure>
        <div className="ac__junior-copy">
          <h3 className="m-text-3">Junior academy, Saturday mornings</h3>
          <p className="m-text">Eight-week blocks for ages 8 to 15 that take young drivers from steering basics to a race licence test.</p>
          <ul className="m-list">
            <li>A coach for every four drivers</li>
            <li>Licence test preparation</li>
            <li>Progress card after each block</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Join the academy</span>
          </a>
        </div>
      </div>
    </section>
  );
}
