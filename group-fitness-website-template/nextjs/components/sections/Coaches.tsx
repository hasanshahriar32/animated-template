/** coaches: a held screen where four coach cards roll past sideways with striped suns (animation: scene:coaches) */
export default function Coaches() {
  return (
    <section id="coaches" data-8b-section="coaches" aria-labelledby="coaches-title">
      <div className="co__stage">
        <div className="co__track" data-8b-items=":scope > .co__card">
          <div className="co__head">
            <h2 className="m-text-2" id="coaches-title">Your coaches</h2>
            <p className="m-text-5">Four people who will learn your name in the first class and shout it, kindly, in the second.</p>
          </div>
          <article className="co__card">
            <div className="co__visual">
              <span className="co__sun" aria-hidden="true" />
              <div className="co__photo m-photo">
                <img src="https://images.unsplash.com/photo-1683848644078-f339179c4ff6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z3ltJTIwcG9ydHJhaXQlMjB3b21hbnxlbnwxfDF8fHwxNzkxMzY1NTQ4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="Dani, arms crossed in a training top against a blue backdrop" width="2624" height="3936" loading="lazy" />
              </div>
            </div>
            <h3 className="m-text-2">Dani Reyes</h3>
            <p className="m-text-3">Box Burn · Jump</p>
            <p className="m-text">Boxed for Yorkshire at nineteen. Counts in fours, cheers in capitals.</p>
          </article>
          <article className="co__card">
            <div className="co__visual">
              <span className="co__sun" aria-hidden="true" />
              <div className="co__photo m-photo">
                <img src="https://images.unsplash.com/photo-1609858922226-d8e75c4502e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZpdG5lc3MlMjBjb2FjaCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTM2NTY0Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Marco grinning and holding a weight plate out in front of him" width="4000" height="6000" loading="lazy" />
              </div>
            </div>
            <h3 className="m-text-2">Marco Bell</h3>
            <p className="m-text-3">Pump · Step &amp; Sweat</p>
            <p className="m-text">Builds strength one rep at a time and picks every song himself.</p>
          </article>
          <article className="co__card">
            <div className="co__visual">
              <span className="co__sun" aria-hidden="true" />
              <div className="co__photo m-photo">
                <img src="https://images.unsplash.com/photo-1755549477030-5642e66b6847?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGZpdG5lc3MlMjBjb2FjaCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTM2NTY0Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Bev in glasses and a coral T-shirt, laughing" width="4000" height="6000" loading="lazy" />
              </div>
            </div>
            <h3 className="m-text-2">Bev Okafor</h3>
            <p className="m-text-3">Stretch &amp; Unwind · Step &amp; Sweat</p>
            <p className="m-text">Has taught step since 1986 and still does the best grapevine in Leeds.</p>
          </article>
          <article className="co__card">
            <div className="co__visual">
              <span className="co__sun" aria-hidden="true" />
              <div className="co__photo m-photo">
                <img src="https://images.unsplash.com/photo-1619361814016-4acc36025fa9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGVyc29uYWwlMjB0cmFpbmVyJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTM2NTU0OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Theo standing outdoors in a red and black training T-shirt" width="4000" height="5000" loading="lazy" />
              </div>
            </div>
            <h3 className="m-text-2">Theo Lund</h3>
            <p className="m-text-3">Skate Fit · Dance Cardio</p>
            <p className="m-text">Learned to skate at a roller disco aged nine and never really stopped.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
