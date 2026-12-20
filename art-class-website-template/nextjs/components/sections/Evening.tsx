/** evening: four numbered steps of a class evening, each a framed photo with a step chip and one sentence */
export default function Evening() {
  return (
    <section id="evening" data-8b-section="evening" aria-labelledby="evening-title">
      <div className="ev-head">
        <div>
          <h2 className="m-text-2" id="evening-title">An evening at the <span className="m-mark" data-8b-motion="mark" data-8b-enter="84%">table</span></h2>
          {" "}
          <span className="ev-time m-text-3">from 18:30 to 20:30, tea at the break</span>
        </div>
        <p className="m-text">Every class follows the same four steps, so the room settles quickly and the evening goes to practice rather than explanations.</p>
      </div>
      <ol className="ev-steps" data-8b-items="">
        <li className="ev-step">
          <figure className="ev-photo m-surface" data-8b-motion="mount">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1687145183501-0c8e76bc2175?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aGFuZHdyaXRpbmclMjBwcmFjdGljZXxlbnwxfDB8fHwxNzkxNDcxMjMwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A hand writing lines of practice strokes with a pen" width="1600" height="1280" loading="lazy" decoding="async" />
            </div>
            <figcaption className="m-badge">Step 1: Warm-up</figcaption>
          </figure>
          <p className="ev-text m-text">Ten minutes of straights, ovals and arches on layout paper, until the hand stops gripping the pen.</p>
        </li>
        <li className="ev-step">
          <figure className="ev-photo m-surface" data-8b-motion="mount">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1787725076201-f37ddbbff821?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YXJ0JTIwdGVhY2hlciUyMGRlbW9uc3RyYXRpb258ZW58MXwwfHx8MTc5MTQ3MTE1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A tutor in an apron points at a painting while talking to a student" width="1600" height="900" loading="lazy" decoding="async" />
            </div>
            <figcaption className="m-badge">Step 2: Demonstration</figcaption>
          </figure>
          <p className="ev-text m-text">Your tutor draws or letters the evening's form slowly, twice, talking through the order of every stroke.</p>
        </li>
        <li className="ev-step">
          <figure className="ev-photo m-surface" data-8b-motion="mount">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1791298043001-d6488112d8da?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXJ0JTIwd29ya3Nob3AlMjB0YWJsZSUyMHBlb3BsZSUyMGRyYXdpbmd8ZW58MXwwfHx8MTc5MTQ3MTA4MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Two women laughing at a table covered in drawing materials during a class" width="1600" height="1067" loading="lazy" decoding="async" />
            </div>
            <figcaption className="m-badge">Step 3: Practice</figcaption>
          </figure>
          <p className="ev-text m-text">Eighty minutes at your own sheet. The tutor goes table to table and corrects in red pen, never on your page.</p>
        </li>
        <li className="ev-step">
          <figure className="ev-photo m-surface" data-8b-motion="mount">
            <div className="m-surface__photo">
              <img src="https://images.unsplash.com/photo-1753164597585-6d42636ea099?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZHJhd2luZ3MlMjBwaW5uZWQlMjBvbiUyMHdhbGwlMjBzdHVkaW98ZW58MXwwfHx8MTc5MTQ3MTE0OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="Pencil sketches and notes pinned to a grid board" width="1600" height="900" loading="lazy" decoding="async" />
            </div>
            <figcaption className="m-badge">Step 4: The wall</figcaption>
          </figure>
          <p className="ev-text m-text">At 20:15 the sheets go up on the wall. We look at what changed since last week, not at what went wrong.</p>
        </li>
      </ol>
    </section>
  );
}
