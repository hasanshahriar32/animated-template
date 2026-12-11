/** clubs: four dated event rows: supper club, film night, market walk, pub quiz */
export default function Clubs() {
  return (
    <section id="clubs" data-8b-section="clubs">
      <div className="l-wrap">
        <div className="cl__head">
          <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">After class</span> <span className="m-heading__line m-heading__accent">Where’s everyone?</span></h2>
          <p className="m-lead">Clubs are free for students and five dollars for friends who just want to listen.</p>
        </div>
        <ol className="cl__list" data-8b-items=":scope > li">
          <li className="cl__row">
            <span className="cl__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <time className="cl__date" dateTime="2026-10-13">Tue 13 Oct</time>
            {" "}
            <h3 className="m-title">Spanish supper club</h3>
            <p className="m-text cl__text">Casa Nuno, 2 Example Avenue. Three courses and one rule: no English after the starter.</p>
          </li>
          <li className="cl__row">
            <span className="cl__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <time className="cl__date" dateTime="2026-10-15">Thu 15 Oct</time>
            {" "}
            <h3 className="m-title">French film night</h3>
            <p className="m-text cl__text">At the school. We watch it twice: once with subtitles, once arguing about what happened.</p>
          </li>
          <li className="cl__row">
            <span className="cl__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <time className="cl__date" dateTime="2026-10-17">Sat 17 Oct</time>
            {" "}
            <h3 className="m-title">Italian market walk</h3>
            <p className="m-text cl__text">The Saturday market, 9 am. Buy lunch for the group, ordering only in Italian. Rosa pays for the coffee.</p>
          </li>
          <li className="cl__row">
            <span className="cl__rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="90%" />
            {" "}
            <time className="cl__date" dateTime="2026-10-21">Wed 21 Oct</time>
            {" "}
            <h3 className="m-title">Pub quiz in German</h3>
            <p className="m-text cl__text">Linden Tavern, 7 pm. Six rounds, one team per table, and points for the best wrong answer.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
