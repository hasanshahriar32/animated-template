/** swim-school: pool-blue section with heading, lead and a Book a trial button above four swimming lanes, each with a number, photo, class name, ages and sentence (animation: scene:lessons) */
export default function Lessons() {
  return (
    <section id="lessons" data-8b-section="swim-school">
      <div className="wrap">
        <div className="lessons__head">
          <h2 className="m-text-3" data-8b-motion="surface" data-8b-enter="90%">Swim school</h2>
          <p className="m-text-6 lessons__lead" data-8b-motion="surface" data-8b-enter="90%">From first float to fifty metres in ten Saturdays.</p>
          <div className="lessons__aside" data-8b-motion="surface" data-8b-enter="90%">
            <p className="m-text">Classes of six with two teachers in the water, on Saturday mornings before the park opens.</p>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Book a trial</span>
            </a>
          </div>
        </div>
        <ol className="lessons__lanes" data-8b-items=":scope > li">
          <li className="lessons__lane">
            <span className="lessons__num">1</span>
            {" "}
            <div className="lessons__swimmer">
              <figure className="lessons__photo">
                <img src="https://images.unsplash.com/photo-1726800820564-2eaecaa66b37?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fHN3aW0lMjBpbnN0cnVjdG9yfGVufDF8MHx8fDE3OTE0NTQzNzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="A mother holding her toddler on a yellow noodle in the pool" width="1600" height="1071" loading="lazy" />
              </figure>
              <div className="lessons__copy">
                <h3 className="m-text-7">Bubbles <span className="m-text-5">Ages 3–5</span></h3>
                <p className="m-text">Faces in, blow out, giggle. A grown-up stays in the water for the first four weeks.</p>
              </div>
            </div>
          </li>
          <li className="lessons__lane">
            <span className="lessons__num">2</span>
            {" "}
            <div className="lessons__swimmer">
              <figure className="lessons__photo">
                <img src="https://images.unsplash.com/photo-1542497299-99d5862669b4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3dpbW1pbmclMjBsZXNzb24lMjBjaGlsZHxlbnwxfDB8fHwxNzkxNDU0MzY5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="A smiling boy lying on a bodyboard in sunlit water" width="1600" height="1067" loading="lazy" />
              </figure>
              <div className="lessons__copy">
                <h3 className="m-text-7">Floats <span className="m-text-5">Ages 4–6</span></h3>
                <p className="m-text">Star shapes on the back, then on the front, then a few kicks holding a board.</p>
              </div>
            </div>
          </li>
          <li className="lessons__lane">
            <span className="lessons__num">3</span>
            {" "}
            <div className="lessons__swimmer">
              <figure className="lessons__photo">
                <img src="https://images.unsplash.com/photo-1651614158095-b98b6c1da74b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3dpbW1pbmclMjBsZXNzb24lMjBjaGlsZHxlbnwxfDB8fHwxNzkxNDU0MzY5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=150&amp;q=60" alt="A class of children kicking across the pool on pink kickboards" width="1600" height="1065" loading="lazy" />
              </figure>
              <div className="lessons__copy">
                <h3 className="m-text-7">Kicks <span className="m-text-5">Ages 5–8</span></h3>
                <p className="m-text">Kickboards down the lane and back, breathing to the side, first strokes without help.</p>
              </div>
            </div>
          </li>
          <li className="lessons__lane">
            <span className="lessons__num">4</span>
            {" "}
            <div className="lessons__swimmer">
              <figure className="lessons__photo">
                <img src="https://images.unsplash.com/photo-1630049038179-afaaebb62fe2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHN3aW0lMjBpbnN0cnVjdG9yfGVufDF8MHx8fDE3OTE0NTQzNzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="A swimmer in a blue cap mid-stroke between lane ropes, spray flying" width="1600" height="1004" loading="lazy" />
              </figure>
              <div className="lessons__copy">
                <h3 className="m-text-7">Lengths <span className="m-text-5">Ages 7+</span></h3>
                <p className="m-text">Twenty-five metres of front crawl without touching the rope, then fifty for the badge.</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
