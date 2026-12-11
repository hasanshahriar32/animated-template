/** clear-room: an empty room photo with a text column on each side (animation: scene:clear-room-open) */
export default function ClearRoom() {
  return (
    <section id="clear-room" data-8b-section="clear-room">
      <div className="cr__grid">
        <div className="cr__col cr__col--a">
          <h2 className="m-text-6">The room you get back</h2>
          <p className="m-text">Most of what fills a home is waiting for a later that comes once a year: the camping kit, the Christmas boxes, the cot between babies. Move it here and the spare room is a room again.</p>
        </div>
        <figure className="cr__photo">
          <img src="https://images.unsplash.com/photo-1659284994817-1524ba392ce0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGVtcHR5JTIwd2hpdGUlMjByb29tJTIwc3VubGlnaHR8ZW58MXwwfHx8MTc5MTQ0MzY5Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1490&q=60" alt="An empty white room with afternoon sun falling across the walls in stripes" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="cr__col cr__col--b">
          <p className="m-text-5">A desk. A guest bed. A floor for the jigsaw.</p>
          <p className="m-text">Our customers clear about nine square metres at home on average, the size of a box room. Bring it in one trip; we lend the trolley and the van.</p>
          {" "}
          <a className="m-link m-text" href="#units">Find the size that fits</a>
        </div>
      </div>
    </section>
  );
}
