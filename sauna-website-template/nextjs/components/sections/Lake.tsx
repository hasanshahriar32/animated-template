/** lake: a wide photo of the boardwalk into fog beside a heading, a paragraph and four facts */
export default function Lake() {
  return (
    <section id="lake" className="l-sec" data-8b-section="lake" aria-labelledby="lake-title">
      <p className="m-rail">The lake</p>
      <figure className="m-photo lk-photo" data-8b-motion="depth">
        <img src="https://images.unsplash.com/photo-1468258189056-318bbd4b6085?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Zm9nZ3klMjBwaW5lJTIwZm9yZXN0JTIwbGFrZXxlbnwxfDB8fHwxNzkxMzg0MTI3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1090&q=60" alt="The boardwalk across the reeds disappearing into fog and pines" width="1600" height="1067" loading="lazy" />
      </figure>
      <div className="lk-copy">
        <h2 id="lake-title" className="m-text-3">
          <span>The fifth room</span>
          <span>has no walls</span>
        </h2>
        <p className="m-text" data-8b-motion="steam">Ellery Water is fed by springs and stays cold even in August. A boardwalk crosses the reeds to our jetty, the ladder goes down three and a half metres, and from December a stove burns at the end of the ice channel.</p>
        <ul className="lk-facts m-text" data-8b-motion="steam" data-steam-items=":scope > li" data-8b-items=":scope > li">
          <li>Boardwalk to the jetty, sixty-four metres</li>
          <li>Ladder and rope line out to the buoys</li>
          <li>Ice channel from December to March</li>
          <li>A lifeguard on the jetty at weekends</li>
        </ul>
      </div>
    </section>
  );
}
