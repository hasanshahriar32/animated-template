/** seasons: "Every month, whatever is on": four panels on a horizontal track, each with a tilted photo, title, when and a paragraph (animation: scene:seasons) */
export default function Seasons() {
  return (
    <section id="seasons" data-8b-section="seasons" aria-labelledby="seasons-title">
      <div className="seasons__pin">
        <div className="seasons__head">
          <h2 className="m-text-3" id="seasons-title">Every month,<br />whatever is on</h2>
          <p className="m-text-7">Four regular nights that run alongside the new releases.</p>
        </div>
        <ol className="seasons__track" data-8b-items=":scope > li">
          <li className="seasons__panel m-surface">
            <div className="m-window seasons__window">
              <div className="m-window__pane">
                <img src="https://images.unsplash.com/photo-1593182414081-ddbafde27912?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHNub3clMjBmb3Jlc3QlMjBmaWd1cmV8ZW58MXwwfHx8MTc5MTQwNTA5NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="Trees heavy with snow in a white field" width="1600" height="1067" loading="lazy" />
              </div>
            </div>
            <div className="seasons__text">
              <h3 className="m-text-4">Sunday Reels</h3>
              <p className="seasons__when m-text-5">Sundays at 15:00 · Screen One</p>
              <p className="m-text">A classic on 35mm every Sunday afternoon, introduced by whoever on the team loves it most. Tea in the interval.</p>
            </div>
          </li>
          <li className="seasons__panel m-surface-2">
            <div className="m-window seasons__window">
              <div className="m-window__pane">
                <img src="https://images.unsplash.com/photo-1507324554506-c701c6b592a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMG5lb24lMjBzaWduJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTQwNTEyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A neon sign glowing in the dark" width="1600" height="1067" loading="lazy" />
              </div>
            </div>
            <div className="seasons__text">
              <h3 className="m-text-4">Late Doubles</h3>
              <p className="seasons__when m-text-5">Fridays from 22:15 · Screen One</p>
              <p className="m-text">Two films that should never have met, one ticket and a fifteen-minute break for the bar in between.</p>
            </div>
          </li>
          <li className="seasons__panel m-surface-4">
            <div className="m-window seasons__window">
              <div className="m-window__pane">
                <img src="https://images.unsplash.com/photo-1669393479931-542884595a50?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHBpYW5vJTIwaGFuZHN8ZW58MXwwfHx8MTc5MTQwNTEyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Hands on the keys of a piano" width="1600" height="1068" loading="lazy" />
              </div>
            </div>
            <div className="seasons__text">
              <h3 className="m-text-4">Silent + Piano</h3>
              <p className="seasons__when m-text-5">First Wednesday · 19:30</p>
              <p className="m-text">A silent film with a live score by pianist Ruth Ferrier, improvised from the first frame to the last.</p>
            </div>
          </li>
          <li className="seasons__panel m-surface-3">
            <div className="m-window seasons__window">
              <div className="m-window__pane">
                <img src="https://images.unsplash.com/photo-1706025000626-6ecadce42a82?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2hpbGRyZW4lMjBsYXVnaGluZyUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MXwwfHx8MTc5MTQwNTEyNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Two children laughing together in the street" width="1600" height="1067" loading="lazy" />
              </div>
            </div>
            <div className="seasons__text">
              <h3 className="m-text-4">Small Screenings</h3>
              <p className="seasons__when m-text-5">Saturdays at 11:00 · Screen Two</p>
              <p className="m-text">Films for under-tens with the lights half up and the sound a little down. Children £3, grown-ups £4.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
