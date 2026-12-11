/** studio: a free recording studio for authors: heading, text, button, two photos and four fact tiles */
export default function Studio() {
  return (
    <section id="studio" data-8b-section="studio">
      <div className="st-head">
        <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">A booth with a red floor, free for our authors</h2>
        <p className="m-text-6">Two soundproofed rooms on Example Street, a producer on call and a kettle that is always on. Every Gabble author gets eight hours a month at no cost.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__disc" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </span>
          <span className="m-btn__label">Book a session</span>
        </a>
      </div>
      <figure className="st-photo st-photo--main">
        <img src="https://images.unsplash.com/photo-1621542864146-46c51689f19f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmVjb3JkaW5nJTIwYm9vdGglMjBhY291c3RpYyUyMHBhbmVsc3xlbnwxfDB8fHwxNzkxMzIxOTc4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=770&q=60" alt="A small recording booth with black foam panels, a red floor and a microphone on a stand" width="1600" height="1067" loading="lazy" />
      </figure>
      <figure className="st-photo st-photo--side">
        <img src="https://images.unsplash.com/photo-1638389745870-20140b3d4237?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWFuJTIwaGVhZHBob25lcyUyMG1pY3JvcGhvbmUlMjBwb2RjYXN0fGVufDF8MHx8fDE3OTEzMjE4OTZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="A host in headphones reading from a script at the microphone" width="1000" height="668" loading="lazy" />
      </figure>
      <ul className="st-facts" data-8b-items=":scope > li">
        <li className="st-fact st-fact--white" data-8b-motion="echo">
          <h3 className="m-text-4">Two rooms</h3>
          <p className="m-text-5">A booth for two and a table for six.</p>
        </li>
        <li className="st-fact m-surface-2" data-8b-motion="echo">
          <h3 className="m-text-4">Open six days</h3>
          <p className="m-text-5">Monday to Saturday, 9:00 to 21:00.</p>
        </li>
        <li className="st-fact m-surface-3" data-8b-motion="echo">
          <h3 className="m-text-4">The gear</h3>
          <p className="m-text-5">Four microphones, a mixer and someone who knows the mixer.</p>
        </li>
        <li className="st-fact st-fact--white" data-8b-motion="echo">
          <h3 className="m-text-4">Where</h3>
          <p className="m-text-5">Example Street 1, Lisbon. Ring twice.</p>
        </li>
      </ul>
    </section>
  );
}
