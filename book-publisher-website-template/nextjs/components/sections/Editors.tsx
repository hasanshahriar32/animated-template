/** editors: text about the two founders beside two portraits, with a Write to the editors button (animation: scene:square) */
export default function Editors() {
  return (
    <section id="editors" data-8b-section="editors" aria-labelledby="editors-title">
      <div className="editors__text">
        <h2 className="m-text-2" id="editors-title">The editors</h2>
        <p>Ruth Calloway and Sam Akhtar started Octavo in 2013 with one translated novel, a borrowed van and a list of eleven bookshops that said yes.</p>
        <p>Ruth edits fiction and translation; Sam edits essays and poetry and sets every cover himself. Between them they read about two thousand manuscripts a year, each one to the last page.</p>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Write to the editors</span>
          <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M2 8h11M9 4l4 4-4 4" />
          </svg>
        </a>
      </div>
      <div className="editors__people" data-8b-items="">
        <figure className="editor">
          <div className="editor__frame">
            <img src="https://images.unsplash.com/photo-1627386100558-072f80c17b86?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBvcnRyYWl0JTIwd29tYW4lMjBlZGl0b3IlMjBnbGFzc2VzfGVufDF8MXx8fDE3OTE0NzE1MDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" width="5304" height="7952" alt="Ruth Calloway, publisher, in a white shirt and round glasses" loading="lazy" />
          </div>
          <figcaption>
            <p className="m-text-6">Ruth Calloway</p>
            <p className="m-text-5">Publisher, fiction and translation</p>
          </figcaption>
        </figure>
        <figure className="editor">
          <div className="editor__frame">
            <img src="https://images.unsplash.com/photo-1784653193092-43c8a20f92dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9ydHJhaXQlMjB3b21hbiUyMHN0dWRpbyUyMGdyZXl8ZW58MXwxfHx8MTc5MTQ3MTUwMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" width="3648" height="5472" alt="Sam Akhtar, editor, in a grey turtleneck against a green wall" loading="lazy" />
          </div>
          <figcaption>
            <p className="m-text-6">Sam Akhtar</p>
            <p className="m-text-5">Editor, essays and poetry</p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
