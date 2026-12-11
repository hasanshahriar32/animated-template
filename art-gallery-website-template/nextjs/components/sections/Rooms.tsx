/** rooms: dark stage with the heading "Four rooms, one long night", a Plan a visit button and a plan of four rooms that a coral lamp walks through (animation: scene:rooms) */
export default function Rooms() {
  return (
    <section id="rooms" data-8b-section="rooms" aria-labelledby="rooms-title">
      <div className="rm-stage">
        <div className="rm-intro">
          <h2 className="m-text-4" id="rooms-title" data-8b-motion="rise"><span className="m-text-4__ln">Four rooms,</span> <span className="m-text-4__ln m-text-4__b">one long night</span></h2>
          <p className="m-text-3">The building was a printing house. Its four rooms keep their own light after dark, and every visit walks through all of them.</p>
          {" "}
          <a className="m-btn-3" href="#contact">
            <span className="m-btn-3__label">Plan a visit</span>
          </a>
        </div>
        <div className="rm-plan" data-8b-items=":scope > .rm-room" data-8b-fixed="4">
          <figure className="rm-room">
            <img src="https://images.unsplash.com/photo-1773169263929-d6e1d239c1c0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2N1bHB0dXJlJTIwZ2FsbGVyeSUyMGRyYW1hdGljJTIwbGlnaHR8ZW58MXwxfHx8MTc5MTIzNjM4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" alt="Sculptures in a long gallery lit warmly from behind glass" width="600" height="900" loading="lazy" />
            <span className="rm-veil" aria-hidden="true" />
            <figcaption>
              <span className="m-text-6">Amber Hall</span>
              <span className="m-text-3">Late views and performances</span>
            </figcaption>
          </figure>
          <figure className="rm-room">
            <img src="https://images.unsplash.com/photo-1768141739211-fe693deaa33f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bXVzZXVtJTIwZXhoaWJpdGlvbiUyMGRhcmslMjByb29tJTIwbGlnaHQlMjBpbnN0YWxsYXRpb258ZW58MXwwfHx8MTc5MTIzNjM3OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A dark doorway outlined by red and yellow light" width="900" height="600" loading="lazy" />
            <span className="rm-veil" aria-hidden="true" />
            <figcaption>
              <span className="m-text-6">The Red Room</span>
              <span className="m-text-3">One installation a season</span>
            </figcaption>
          </figure>
          <figure className="rm-room">
            <img src="https://images.unsplash.com/photo-1787837559133-44548b06cc91?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2N1bHB0dXJlJTIwZ2FsbGVyeSUyMGRyYW1hdGljJTIwbGlnaHR8ZW58MXwxfHx8MTc5MTIzNjM4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=310&amp;q=60" alt="Stone sculptures in a narrow concrete corridor under a skylight" width="600" height="900" loading="lazy" />
            <span className="rm-veil" aria-hidden="true" />
            <figcaption>
              <span className="m-text-6">The Stone Corridor</span>
              <span className="m-text-3">Sculpture under one skylight</span>
            </figcaption>
          </figure>
          <figure className="rm-room">
            <img src="https://images.unsplash.com/photo-1572947650440-e8a97ef053b2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YXJ0JTIwZ2FsbGVyeSUyMGludGVyaW9yJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTIzNjM3OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="A long dark hallway with paintings lit on both walls" width="900" height="600" loading="lazy" />
            <span className="rm-veil" aria-hidden="true" />
            <figcaption>
              <span className="m-text-6">The Long Hall</span>
              <span className="m-text-3">Paintings hung for low light</span>
            </figcaption>
          </figure>
          <div className="rm-lamp" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
