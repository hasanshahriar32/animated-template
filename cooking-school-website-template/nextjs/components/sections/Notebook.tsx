/** notebook: a pinned sideways track of four dated notes from the teachers (animation: scene:notebook) */
export default function Notebook() {
  return (
    <section id="notebook" data-8b-section="notebook">
      <div className="notebook__pin">
        <div className="notebook__track" data-8b-items=":scope > .notebook__note">
          <div className="notebook__intro">
            <h2 className="notebook__title m-display">The Notebook</h2>
            <p className="m-text-2">What the teachers write down between classes: a method, a mistake worth making once, a recipe from the archive.</p>
          </div>
          <article className="notebook__note">
            <figure className="notebook__figure">
              <img className="notebook__img" src="https://images.unsplash.com/photo-1590346313583-492cdf7c5f6b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2VhJTIwc2FsdCUyMGZsYWtlc3xlbnwxfDB8fHwxNzkxNTUyODM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" width="900" height="600" alt="A wooden spoon of flaky salt on a dark surface" loading="lazy" />
            </figure>
            <p className="m-label">2 October 2026</p>
            <h3 className="m-title" id="note-salt">Salt the water twice</h3>
            <p className="m-text-3">Once for the pasta and once for you: why we taste the pot before the pan, every time.</p>
            {" "}
            <a className="m-link m-label" href="#notebook" aria-describedby="note-salt">Read the note</a>
          </article>
          <article className="notebook__note">
            <figure className="notebook__figure">
              <img className="notebook__img" src="https://images.unsplash.com/photo-1693500383228-dd0bdc78eba6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Y2FiYmFnZSUyMG9uJTIwdGFibGV8ZW58MXwwfHx8MTc5MTU1MjgzN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" width="900" height="632" alt="A savoy cabbage on a black background" loading="lazy" />
            </figure>
            <p className="m-label">18 September 2026</p>
            <h3 className="m-title" id="note-savoy">A savoy, five ways</h3>
            <p className="m-text-3">One cabbage, a sharp knife and a week of suppers from the Larder's shelves.</p>
            {" "}
            <a className="m-link m-label" href="#notebook" aria-describedby="note-savoy">Read the note</a>
          </article>
          <article className="notebook__note">
            <figure className="notebook__figure">
              <img className="notebook__img" src="https://images.unsplash.com/photo-1604973965442-30ccfd6038e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJ1dHRlciUyMG1lbHRpbmclMjBwYW58ZW58MXwwfHx8MTc5MTU1Mjg0NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=720&amp;q=60" width="900" height="600" alt="A dish of butter beside an enamel bowl and a steel pot" loading="lazy" />
            </figure>
            <p className="m-label">4 September 2026</p>
            <h3 className="m-title" id="note-butter">Brown butter, and when to stop</h3>
            <p className="m-text-3">The smell changes before the colour does. Here is how to catch the moment.</p>
            {" "}
            <a className="m-link m-label" href="#notebook" aria-describedby="note-butter">Read the note</a>
          </article>
          <article className="notebook__note">
            <figure className="notebook__figure">
              <img className="notebook__img" src="https://images.unsplash.com/photo-1758738880761-b4930995abb6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aW5ncmVkaWVudHMlMjBvbiUyMGJsdWUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTE1NTI3NzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=850&amp;q=60" width="900" height="506" alt="An onion held in the air above a pile of onions on blue" loading="lazy" />
            </figure>
            <p className="m-label">21 August 2026</p>
            <h3 className="m-title" id="note-onion">Agnes's onion soup, 1926</h3>
            <p className="m-text-3">From the first notebook in the archive: three onions, a heel of bread and patience.</p>
            {" "}
            <a className="m-link m-label" href="#notebook" aria-describedby="note-onion">Read the note</a>
          </article>
        </div>
      </div>
    </section>
  );
}
