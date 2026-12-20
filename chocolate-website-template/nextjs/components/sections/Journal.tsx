/** journal: three columns: a note from the head chocolatier with a portrait, a large quote and two article cards (animation: scene:journal) */
export default function Journal() {
  return (
    <section id="journal" data-8b-section="journal">
      <h2 className="jo__title m-text-2">From the bench</h2>
      <div className="jo__grid">
        <div className="jo__note">
          <div className="jo__author">
            <figure className="jo__portrait">
              <img src="https://images.unsplash.com/photo-1697659602792-31dcb2a5a4ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hlZiUyMHBvcnRyYWl0JTIwZGFya3xlbnwxfDF8fHwxNzkxNDYyOTA1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" width="3712" height="5568" alt="Tomas Reid finishing a tray at the bench" loading="lazy" />
            </figure>
            <p className="m-text-5">
              <strong>Tomas Reid</strong>
              <br />
              <span className="jo__role">Head chocolatier</span>
            </p>
          </div>
          <p className="m-text-5">We opened Merle in 2016 with one grinder and a borrowed roaster. The rule has not changed since: if we cannot name the farm, we do not make the bar.</p>
          <p className="m-text-5">These notes are about harvests, failures and the bars that took a year to get right.</p>
        </div>
        <blockquote className="jo__quote">
          <p className="m-text-3" data-8b-split="words">A bar should taste of one place in one year, not of a recipe.</p>
        </blockquote>
        <ul className="jo__articles" data-8b-items="">
          <li className="jo__article">
            <figure className="jo__photo">
              <img src="https://images.unsplash.com/photo-1564491683755-fb07a55a5299?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y29jb2ElMjBmYXJtZXJ8ZW58MXwwfHx8MTc5MTQ2MjgyMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" width="5472" height="3648" alt="A grower in Tumaco holding freshly cut cacao pods" loading="lazy" />
            </figure>
            <p className="jo__cat m-text-6">Farm visit</p>
            <h3 className="m-text-4">Ten days on the Tumaco river delta</h3>
            <p className="jo__date m-text-6">March 2026</p>
          </li>
          <li className="jo__article">
            <figure className="jo__photo">
              <img src="https://images.unsplash.com/photo-1775199272487-8fc946c7c8c0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y29jb2ElMjBwb3dkZXIlMjBkYXJrfGVufDF8MHx8fDE3OTE0NjI3NTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" width="5346" height="3001" alt="A broken chocolate shell dusted with cocoa powder" loading="lazy" />
            </figure>
            <p className="jo__cat m-text-6">At the bench</p>
            <h3 className="m-text-4">Why our Easter shells are four millimetres thick</h3>
            <p className="jo__date m-text-6">February 2026</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
