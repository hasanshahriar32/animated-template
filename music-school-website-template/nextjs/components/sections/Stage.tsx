/** stage: wide concert photo with an outlined card on its lower left: heading, text, next date and two actions (demo: term-end stage nights) */
export default function Stage() {
  return (
    <section id="stage" data-8b-section="stage" aria-labelledby="stage-title">
      <div className="wrap stage__frame">
        <figure className="stage__photo" data-8b-motion="echo" data-8b-enter="90%">
          <img src="https://images.unsplash.com/photo-1760092190035-c29f5b9d5531?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGJhbmQlMjBwbGF5aW5nJTIwc21hbGwlMjBzdGFnZSUyMHdhcm0lMjBsaWdodHMlMjBhdWRpZW5jZXxlbnwxfDB8fHwxNzkxMjcyMzAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1030&amp;q=60" alt="A small band plays a club stage in warm amber light, with the audience in silhouette" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="stage__card m-surface">
          <h2 id="stage-title" className="m-text-5" data-8b-motion="rise" data-8b-split="lines">Stage nights</h2>
          <p className="m-text">Every term, students play a short set for family, friends and the rest of the school, with a sound engineer, real lights and a mentor backstage.</p>
          <p className="stage__date m-text-6"><span className="m-diamond" data-8b-motion="turn" aria-hidden="true" data-8b-enter="92%" />Next: 14 December, live in Lisbon and online</p>
          <div className="stage__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Get a seat</span>
            </a>
            <a className="m-link m-text-6" href="#path">How students get there</a>
          </div>
        </div>
      </div>
    </section>
  );
}
