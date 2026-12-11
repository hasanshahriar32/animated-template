import type { CSSProperties } from 'react';

/** noses: a giant word Noses, a lead and three portraits in arched windows (animation: scene:noses) */
export default function Noses() {
  return (
    <section id="noses" data-8b-section="noses" aria-labelledby="noses-title">
      <h2 className="ns-word m-text-2" id="noses-title" style={{ '--len': "5" } as CSSProperties}>Noses</h2>
      <p className="ns-lead m-text-6">Three people choose what goes in the cabinet. None of them sells on commission.</p>
      <ul className="ns-list" data-8b-items=":scope > li" data-8b-fixed="3">
        <li className="ns-person">
          <div className="ns-arch">
            <img src="https://images.unsplash.com/photo-1764384700065-304c92b11e9c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29tYW4lMjBwb3J0cmFpdCUyMGRhcmslMjBiYWNrZ3JvdW5kJTIwY2FsbXxlbnwxfDF8fHwxNzkxNDQwMDU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" width="1600" height="2400" alt="Portrait of Ines Marlow in profile, in low light" loading="lazy" />
          </div>
          <h3 className="m-text-6">Ines Marlow</h3>
          <p className="ns-role m-text-4">Founder and perfumer</p>
          <p className="ns-bio m-text">Trained in Grasse, left for Leith. Makes the four extraits and turns down most briefs.</p>
        </li>
        <li className="ns-person">
          <div className="ns-arch">
            <img src="https://images.unsplash.com/photo-1631396327819-8683b8fda119?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWFuJTIwcG9ydHJhaXQlMjBjcmFmdHNtYW4lMjBhcHJvbnxlbnwxfDF8fHwxNzkxNDQwMDU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" width="1600" height="2400" alt="Portrait of Callum Reid in a leather apron at his workbench" loading="lazy" />
          </div>
          <h3 className="m-text-6">Callum Reid</h3>
          <p className="ns-role m-text-4">Buyer</p>
          <p className="ns-bio m-text">Visits the growers. Keeps a notebook of every harvest that was too poor to buy.</p>
        </li>
        <li className="ns-person">
          <div className="ns-arch">
            <img src="https://images.unsplash.com/photo-1759354192456-71975b190c51?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHdvbWFuJTIwcG9ydHJhaXQlMjBkYXJrJTIwYmFja2dyb3VuZCUyMGNhbG18ZW58MXwxfHx8MTc5MTQ0MDA1NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" width="1600" height="2400" alt="Portrait of Sara Okafor looking down, warm light on her face" loading="lazy" />
          </div>
          <h3 className="m-text-6">Sara Okafor</h3>
          <p className="ns-role m-text-4">Session host</p>
          <p className="ns-bio m-text">Runs the blind sessions. Has never once told anyone what they ought to like.</p>
        </li>
      </ul>
    </section>
  );
}
