/** tutors: heading and note, four tutor portraits with name and subject on a caption, one line of background each (animation: scene:tutors) */
export default function Tutors() {
  return (
    <section id="tutors" data-8b-section="tutors" aria-labelledby="tutors-title">
      <div className="wrap">
        <div className="tu-head">
          <h2 className="m-text-3" id="tutors-title">Tutors who stay for the whole year</h2>
          <p className="tu-note m-text">Twenty-three tutors, most of them teachers, examiners or researchers. None takes more than eight students, so Thursday at five stays Thursday at five.</p>
        </div>
        <ul className="tu-grid" data-8b-items="">
          <li className="tu-card">
            <figure className="tu-photo m-frame">
              <img src="https://images.unsplash.com/photo-1651017810068-7ec4cf8bd7e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWFuJTIwcG9ydHJhaXQlMjBzb2Z0JTIwbGlnaHR8ZW58MXwxfHx8MTc5MTQ3NDI0OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Daniel Achterberg, a maths tutor with glasses and a beard, in low light" width="800" height="1000" loading="lazy" />
              <figcaption className="tu-cap">
                <strong className="m-text-4">Daniel Achterberg</strong>
                <span className="m-text-5">Maths &amp; Further Maths</span>
              </figcaption>
            </figure>
            <p className="tu-line m-text">Researcher in applied maths at the University of Manchester; with Ruby since Year 10.</p>
          </li>
          <li className="tu-card">
            <figure className="tu-photo m-frame">
              <img src="https://images.unsplash.com/photo-1612203304476-2ed23c55b5b9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGVlbiUyMGdpcmwlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDc0MjUxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Inès Morel, a languages tutor, smiling in a grey fleece" width="800" height="1000" loading="lazy" />
              <figcaption className="tu-cap">
                <strong className="m-text-4">Inès Morel</strong>
                <span className="m-text-5">French &amp; Spanish</span>
              </figcaption>
            </figure>
            <p className="tu-line m-text">Grew up in Lyon, marks GCSE French papers each summer and still corrects her own Spanish.</p>
          </li>
          <li className="tu-card">
            <figure className="tu-photo m-frame">
              <img src="https://images.unsplash.com/photo-1730295004949-d3f6c773aedd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fG9sZGVyJTIwd29tYW4lMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDc0MjUzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Margaret Hale, an English tutor, smiling in a room full of pinned pictures" width="800" height="1000" loading="lazy" />
              <figcaption className="tu-cap">
                <strong className="m-text-4">Margaret Hale</strong>
                <span className="m-text-5">English Literature</span>
              </figcaption>
            </figure>
            <p className="tu-line m-text">Taught Year 11 English in Withington for thirty-one years; now teaches one student at a time.</p>
          </li>
          <li className="tu-card">
            <figure className="tu-photo m-frame">
              <img src="https://images.unsplash.com/photo-1578146010057-4459acdca51e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bWFuJTIwcG9ydHJhaXQlMjBzb2Z0JTIwbGlnaHR8ZW58MXwxfHx8MTc5MTQ3NDI0OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Samir Haddad, a physics tutor, against a dark green wall" width="800" height="1000" loading="lazy" />
              <figcaption className="tu-cap">
                <strong className="m-text-4">Samir Haddad</strong>
                <span className="m-text-5">Physics</span>
              </figcaption>
            </figure>
            <p className="tu-line m-text">A former lab engineer who lets students finish a wrong answer before he fixes it.</p>
          </li>
        </ul>
        <p className="tu-more">
          <a className="m-link" href="#contact">Ask who is free this term</a>
        </p>
      </div>
    </section>
  );
}
