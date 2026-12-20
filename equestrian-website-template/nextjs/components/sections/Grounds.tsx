/** grounds: four training grounds: a sticky photo plate that changes with each tile, and four tiles with two-line names and a paragraph (animation: scene:grounds) */
export default function Grounds() {
  return (
    <section id="grounds" data-8b-section="grounds" aria-labelledby="grounds-title">
      <div className="gr__intro">
        <h2 className="m-text-3" id="grounds-title" data-8b-motion="rise">Four Grounds, One Seat</h2>
        <p className="m-text-4 gr__lead" data-8b-motion="rise">Most schools teach on one surface. Ours has four, a short walk apart, and a lesson moves between them as the rider is ready.</p>
      </div>
      <figure className="gr__plate">
        <div className="gr__frames">
          <img className="gr__photo" src="https://images.unsplash.com/photo-1779549095373-6d9ac0d781bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aW5kb29yJTIwcmlkaW5nJTIwYXJlbmF8ZW58MXwwfHx8MTc5MTU1MjcyMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A rider schools a chestnut horse in a sunlit indoor arena" width="1600" height="1067" loading="lazy" />
          {" "}
          <img className="gr__photo" src="https://images.unsplash.com/photo-1595675759825-6b73f7b37cda?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cmlkaW5nJTIwbGVzc29ufGVufDF8MHx8fDE3OTE1NTI3NzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="A rider in a white shirt trots a bay horse around an outdoor arena" width="1600" height="1066" loading="lazy" />
          {" "}
          <img className="gr__photo" src="https://images.unsplash.com/photo-1675059701303-d9936b36aec4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGhvcnNlJTIwcmlkZXJzJTIwZHVuZXN8ZW58MXwwfHx8MTc5MTU1MjcxOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Two riders walk their horses on soft sand below grassy dunes" width="1600" height="1067" loading="lazy" />
          {" "}
          <img className="gr__photo" src="https://images.unsplash.com/photo-1774111063221-888255ef8252?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8aG9yc2UlMjByaWRlcnMlMjBkdW5lc3xlbnwxfDB8fHwxNzkxNTUyNzE5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=620&amp;q=60" alt="Two riders far off on a wide, misty beach at low tide" width="1600" height="900" loading="lazy" />
        </div>
        <figcaption className="m-text-5 gr__cap">Fig. B — The four grounds, a short walk apart</figcaption>
      </figure>
      <ol className="gr__tiles" data-8b-items="" data-8b-fixed="4">
        <li className="gr__tile">
          <h3 className="m-text-6 gr__name"><span className="gr__a">Indoor school</span> <span className="gr__b">Sixty metres under cover</span></h3>
          <p className="m-text gr__text">A rubber and sand surface, mirrors at both ends and a gallery that stays warm through the winter. Every rider's first canter happens here.</p>
          {" "}
          <span className="mark grounds-mark-1" data-8b-motion="mark" data-8b-enter="60% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark grounds-mark-2" data-8b-motion="mark" data-8b-enter="60% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
        <li className="gr__tile">
          <h3 className="m-text-6 gr__name"><span className="gr__a">Outdoor arena</span> <span className="gr__b">Flatwork in the open</span></h3>
          <p className="m-text gr__text">Forty by twenty metres of all-weather surface, a full set of dressage markers and a course of show jumps we change every Monday.</p>
          {" "}
          <span className="mark grounds-mark-3" data-8b-motion="mark" data-8b-enter="60% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark grounds-mark-4" data-8b-motion="mark" data-8b-enter="60% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
        <li className="gr__tile">
          <h3 className="m-text-6 gr__name"><span className="gr__a">Dune tracks</span> <span className="gr__b">Soft sand, steady hills</span></h3>
          <p className="m-text gr__text">Marked tracks through the marram, where horses walk and trot on ground that teaches balance without asking for it.</p>
          {" "}
          <span className="mark grounds-mark-5" data-8b-motion="mark" data-8b-enter="60% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark grounds-mark-6" data-8b-motion="mark" data-8b-enter="60% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
        <li className="gr__tile">
          <h3 className="m-text-6 gr__name"><span className="gr__a">The strand</span> <span className="gr__b">Four miles at low tide</span></h3>
          <p className="m-text gr__text">Firm, flat sand from the yard gate to Holme Point, open to our rides for two hours either side of low water.</p>
          {" "}
          <span className="mark grounds-mark-7" data-8b-motion="mark" data-8b-enter="60% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
          <span className="mark grounds-mark-8" data-8b-motion="mark" data-8b-enter="60% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
        </li>
      </ol>
      {" "}
      <a className="m-btn-2 gr__cta" href="#method">
        <span className="m-btn-2__label">See the method</span>
      </a>
    </section>
  );
}
