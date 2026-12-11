/** room: a photo half and three short stories about the counter, the booths and the back bar (animation: scene:room) */
export default function Room() {
  return (
    <section id="room" className="rm" data-8b-section="room" aria-labelledby="room-title">
      <div className="rm-head">
        <h2 id="room-title" className="m-text-2">A room built for elbows.</h2>
        <p className="m-text-3">Forty seats on Example Street: a counter in front of the griddle, booths along the wall and a bar at the back that stays open late.</p>
      </div>
      <div className="rm-grid" data-8b-items=":scope > .rm-story" data-8b-fixed="3">
        <div className="rm-story">
          <figure className="rm-photo">
            <div className="rm-photo__frame">
              <img src="https://images.unsplash.com/photo-1777621250552-39064a6cf480?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YnVyZ2VyJTIwYmFyJTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTU3MDUyMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=940&q=60" alt="A curved steel counter with a row of wooden stools in front of an open kitchen" width="1600" height="1067" loading="lazy" />
            </div>
          </figure>
          <div className="rm-copy">
            <h3 className="m-text-4">The counter</h3>
            <p className="m-text">Order here, watch the griddle, wait for your name. Twelve stools face the steel, so the best seat in the house is also the loudest.</p>
          </div>
        </div>
        <div className="rm-story">
          <figure className="rm-photo">
            <div className="rm-photo__frame">
              <img src="https://images.unsplash.com/photo-1785768930833-dd40cce095dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZGluZXIlMjBib290aHxlbnwxfDB8fHwxNzkxNTcwNTI0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=940&q=60" alt="Green leather booths and wooden tables under a tiled wall with arched mirrors" width="1600" height="1067" loading="lazy" />
            </div>
          </figure>
          <div className="rm-copy">
            <h3 className="m-text-4">The booths</h3>
            <p className="m-text">Green leather, room for six, a jar of dill spears on every table. Squeeze in; nobody minds an elbow.</p>
          </div>
        </div>
        <div className="rm-story">
          <figure className="rm-photo">
            <div className="rm-photo__frame">
              <img src="https://images.unsplash.com/photo-1767769354554-efeaa233f697?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZGluZXIlMjBib290aHxlbnwxfDB8fHwxNzkxNTcwNTI0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=940&q=60" alt="Red diner stools and booths over a black and white check floor" width="1600" height="1067" loading="lazy" />
            </div>
          </figure>
          <div className="rm-copy">
            <h3 className="m-text-4">The back bar</h3>
            <p className="m-text">Glasgow lager, pickleback shots and a check floor that has seen a few things. Open till midnight on Fridays and Saturdays.</p>
          </div>
        </div>
        {" "}
        <span className="rm-seam" aria-hidden="true" />
      </div>
    </section>
  );
}
