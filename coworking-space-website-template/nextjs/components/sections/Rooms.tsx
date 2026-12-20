import type { CSSProperties } from 'react';

/** rooms: six rooms on a track: photo, name, text and two badges each (long table, open desks, quiet floor, phone booths, meeting rooms, studios) (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rooms__pin">
        <div className="rooms__head">
          <h2 className="rooms__title m-text-7" id="rooms-title" style={{ '--len': "5" } as CSSProperties}>rooms</h2>
          <p className="rooms__lead m-text-4">Six ways to spend a working day, from a chair at the long table to a studio with your own key.</p>
        </div>
        <div className="rooms__track" data-8b-items="" data-8b-box="rooms-track@section">
          <article className="room">
            <figure className="room__photo m-leaf">
              <img src="https://images.unsplash.com/photo-1718040962694-80f1a84e4aef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2hhcmVkJTIwbHVuY2glMjBsb25nJTIwdGFibGV8ZW58MXwwfHx8MTc5MTQ2MjUxMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A long wooden table with chairs on both sides under tall windows" width="3200" height="2133" loading="lazy" />
            </figure>
            <div className="room__body">
              <h3 className="m-text-5">The long table</h3>
              <p className="m-text">Twenty-two seats at one oak table on the ground floor. Take any chair, and expect someone to ask what you’re working on.</p>
              <ul className="room__tags">
                <li className="m-badge">Ground floor</li>
                <li className="m-badge">Any pass</li>
              </ul>
            </div>
          </article>
          <article className="room">
            <figure className="room__photo m-leaf">
              <img src="https://images.unsplash.com/photo-1609915189900-455ffd52e50f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y293b3JraW5nJTIwZGVzayUyMGxhcHRvcCUyMHdpbmRvd3xlbnwxfDF8fHwxNzkxNDYyNDY0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A laptop on a white desk by a window over the street" width="4160" height="6240" loading="lazy" />
            </figure>
            <div className="room__body">
              <h3 className="m-text-5">Open desks</h3>
              <p className="m-text">Hot desks along the tall mill windows. Calls are fine, music lives in headphones, and the printer actually works.</p>
              <ul className="room__tags">
                <li className="m-badge">First floor</li>
                <li className="m-badge">Any pass</li>
              </ul>
            </div>
          </article>
          <article className="room">
            <figure className="room__photo m-leaf">
              <img src="https://images.unsplash.com/photo-1670537114418-1313e0ae41ac?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y293b3JraW5nJTIwZGVzayUyMGxhcHRvcCUyMHdpbmRvd3xlbnwxfDF8fHwxNzkxNDYyNDY0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Someone working alone at a desk behind glass, with plants in the window" width="4160" height="6240" loading="lazy" />
            </figure>
            <div className="room__body">
              <h3 className="m-text-5">The quiet floor</h3>
              <p className="m-text">Library rules from nine to six: no calls, no meetings, keyboards that whisper. It also has the best light in the building.</p>
              <ul className="room__tags">
                <li className="m-badge">Third floor</li>
                <li className="m-badge">Any pass</li>
              </ul>
            </div>
          </article>
          <article className="room">
            <figure className="room__photo m-leaf">
              <img src="https://images.unsplash.com/photo-1716703435698-031227389c1c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGhvbmUlMjBib290aCUyMG9mZmljZXxlbnwxfDF8fHwxNzkxNDYyNTA0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A man on a call inside a green soundproof booth" width="4160" height="6240" loading="lazy" />
            </figure>
            <div className="room__body">
              <h3 className="m-text-5">Phone booths</h3>
              <p className="m-text">Nine soundproofed booths for the calls you’d rather nobody heard. Grab a free one, or book it by the half hour.</p>
              <ul className="room__tags">
                <li className="m-badge">First floor</li>
                <li className="m-badge">Members</li>
              </ul>
            </div>
          </article>
          <article className="room">
            <figure className="room__photo m-leaf">
              <img src="https://images.unsplash.com/photo-1638786246810-39870f0e77d9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWVldGluZyUyMHJvb20lMjBnbGFzcyUyMHRhYmxlfGVufDF8MHx8fDE3OTE0NjI1MDV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A meeting room with a long table, green walls and framed prints" width="6152" height="4101" loading="lazy" />
            </figure>
            <div className="room__body">
              <h3 className="m-text-5">Meeting rooms</h3>
              <p className="m-text">Four rooms for four to twelve people, each with a screen, a whiteboard and windows that open.</p>
              <ul className="room__tags">
                <li className="m-badge">Second floor</li>
                <li className="m-badge">From £25 an hour</li>
              </ul>
            </div>
          </article>
          <article className="room">
            <figure className="room__photo m-leaf">
              <img src="https://images.unsplash.com/photo-1581374820583-317d45555a82?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c21hbGwlMjBwcml2YXRlJTIwb2ZmaWNlJTIwc3R1ZGlvfGVufDF8MHx8fDE3OTE0NjI1MDd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A small private office with a wooden desk, a black chair and shelves" width="5908" height="3939" loading="lazy" />
            </figure>
            <div className="room__body">
              <h3 className="m-text-5">Studios</h3>
              <p className="m-text">Lockable rooms for teams of two to six, with your own key, your own plants and walls you can pin things to.</p>
              <ul className="room__tags">
                <li className="m-badge">Second floor</li>
                <li className="m-badge">From £780 a month</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
