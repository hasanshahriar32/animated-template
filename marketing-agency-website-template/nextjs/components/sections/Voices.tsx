/** voices: four torn portraits on a sideways track threaded on a collage shaft: name, role and a line each (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" className="voices" data-8b-section="voices" aria-labelledby="voices-title">
      <div className="voices__pin">
        <div className="voices__head">
          <h2 id="voices-title" className="m-text-2" data-8b-motion="strip" data-8b-split="lines">The people reading the wind</h2>
          <p className="m-text voices__intro">Four people write the forecast. They spend most of the year inside other people’s group chats — always with permission.</p>
        </div>
        <div className="voices__track">
          <span className="m-arrow voices__thread" aria-hidden="true">
            <span className="m-arrow__part m-arrow__shaft" />
            <span className="m-arrow__part m-arrow__upper" />
            <span className="m-arrow__part m-arrow__lower" />
          </span>
          {" "}
          <ul className="voices__list" data-8b-items=":scope > li">
            <li className="voices__card">
              <div className="m-shard voices__photo" data-cut="b">
                <img className="m-shard__img" src="https://images.unsplash.com/photo-1620122303020-87ec826cf70d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXwxfHx8MTc5MTIxMDMyMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="Mara Ilves, head of strategy, looking into the camera" width="900" height="1350" loading="lazy" decoding="async" />
                <span className="m-shard__tint" aria-hidden="true" />
              </div>
              <h3 className="m-text-5 voices__name">Mara Ilves</h3>
              <p className="m-text-4 voices__role">Head of strategy · forecast lead</p>
              <p className="m-text voices__line">Hosts “Smaller rooms”. Read 140 group chats this year, every one by invitation.</p>
            </li>
            <li className="voices__card">
              <div className="m-shard voices__photo" data-cut="d">
                <img className="m-shard__img" src="https://images.unsplash.com/photo-1684607776189-24a70a10a804?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJsYWNrJTIwYW5kJTIwd2hpdGUlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfDF8fHwxNzkxMjEwMzIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="Jonah Achebe, director of research, in glasses" width="900" height="1382" loading="lazy" decoding="async" />
                <span className="m-shard__tint" aria-hidden="true" />
              </div>
              <h3 className="m-text-5 voices__name">Jonah Achebe</h3>
              <p className="m-text-4 voices__role">Director of research</p>
              <p className="m-text voices__line">Runs the nine-market panel and the 41,000 hours of viewing diaries behind every bearing.</p>
            </li>
            <li className="voices__card">
              <div className="m-shard voices__photo" data-cut="a">
                <img className="m-shard__img" src="https://images.unsplash.com/photo-1641901960200-1e878f0cbf63?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHBvcnRyYWl0JTIwd29tYW58ZW58MXwxfHx8MTc5MTIxMDMyMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="Inès Duarte, creator partnerships, glancing to the side" width="900" height="1194" loading="lazy" decoding="async" />
                <span className="m-shard__tint" aria-hidden="true" />
              </div>
              <h3 className="m-text-5 voices__name">Inès Duarte</h3>
              <p className="m-text-4 voices__role">Creator partnerships</p>
              <p className="m-text voices__line">Works with three hundred creators a year and argues for the unpolished take.</p>
            </li>
            <li className="voices__card">
              <div className="m-shard voices__photo" data-cut="c">
                <img className="m-shard__img" src="https://images.unsplash.com/photo-1676439777386-d67cd2b32e7b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHBvcnRyYWl0JTIwbWFufGVufDF8MXx8fDE3OTEyMTAzMjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" alt="Callum Reyes, measurement lead, glancing to one side" width="900" height="1350" loading="lazy" decoding="async" />
                <span className="m-shard__tint" aria-hidden="true" />
              </div>
              <h3 className="m-text-5 voices__name">Callum Reyes</h3>
              <p className="m-text-4 voices__role">Measurement lead</p>
              <p className="m-text voices__line">Turns recall into a number a finance director will sign off.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
