/** dome: the dome in words: a porthole of star trails that turns and widens to fill the screen behind a heading split over a grid (animation: scene:dome) */
export default function Dome() {
  return (
    <section id="dome" data-8b-section="dome" aria-labelledby="dome-title">
      <div className="dm__stage">
        <div className="dm__sky" aria-hidden="true">
          <div className="dm__turn">
            <img src="https://images.unsplash.com/photo-1778401133146-f99186be5f3d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG9ic2VydmF0b3J5JTIwdGVsZXNjb3BlJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTQ1NDI0OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="1600" height="1067" loading="lazy" />
          </div>
        </div>
        <div className="dm__ring" aria-hidden="true" />
        <h2 className="dm__title" id="dome-title"><span className="dm__w1 m-text-3">A ceiling</span> <span className="dm__w2 m-text-3">that</span> <span className="dm__w3 m-text-3">isn’t there</span></h2>
        <p className="dm__p1 m-text-7">The dome is twenty-three metres across and tilted fifteen degrees toward the horizon, so the sky sits in front of you as well as overhead.</p>
        <p className="dm__p2 m-text">Two hundred and twelve seats lean back thirty degrees. Two laser projectors stitch the picture edge to edge, and the star projector in the middle of the room draws nine thousand stars as sharp points of light, never pixels.</p>
      </div>
    </section>
  );
}
