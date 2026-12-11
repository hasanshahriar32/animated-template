/** founder: a portrait and a short letter from the founder with a sign-off and a link */
export default function Founder() {
  return (
    <section id="founder" className="fd" data-8b-section="founder">
      <figure className="m-frame fd-photo" data-8b-motion="frame">
        <img src="https://images.unsplash.com/photo-1721003080966-423d4017d09d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d29tYW4lMjBwb3J0cmFpdCUyMGNhbG0lMjBzdHVkaW98ZW58MXwxfHx8MTc5MTMyMTgzN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A woman with short hair and crossed arms resting on her chest, looking calmly at the camera" width="1600" height="2400" loading="lazy" />
      </figure>
      <div className="fd-copy">
        <h2 className="m-text-2 fd-h2" data-8b-motion="step"><span className="m-text-2__line">A letter</span> <span className="m-text-2__line">from Mara</span></h2>
        <div className="m-text fd-letter">
          <p>I spent ten years as a theatre coach, teaching actors to show any feeling on cue. Off stage, most of them could not say what they felt on an ordinary Tuesday.</p>
          <p>SENTI began as a Thursday night class for them. Now it is for anyone who has answered “fine” and meant something else entirely.</p>
        </div>
        <p className="fd-sign"><span className="m-text-4">Mara Ilić</span> <span className="m-text-5 fd-role">founder and head coach</span></p>
        <p className="fd-more">
          <a className="m-link" href="#live">Meet her on Thursday Live</a>
        </p>
      </div>
    </section>
  );
}
