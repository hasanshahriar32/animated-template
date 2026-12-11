import type { CSSProperties } from 'react';

/** neighbours: five door numbers in ovals, each with a photo and a line about what is kept behind it */
export default function Neighbours() {
  return (
    <section id="neighbours" data-8b-section="neighbours">
      <div className="nb__head">
        <h2 className="m-text-6" data-8b-motion="roll">Behind 612 doors</h2>
        <p className="m-text" data-8b-motion="roll" style={{ '--roll-delay': "0.08s" } as CSSProperties}>We never open a unit, but people tell us what is inside. A few of them, shared with permission.</p>
      </div>
      <ul className="nb__grid" data-8b-items=":scope > .nb__item">
        <li className="nb__item nb__item--a">
          <p className="nb__door m-text-3" data-8b-motion="oval" style={{ '--oval-delay': "0s" } as CSSProperties}>
            <span className="m-oval">118<svg className="m-oval__ring" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="32" rx="97" ry="29" pathLength="1" /></svg></span>
          </p>
          <figure className="nb__photo" data-8b-motion="paste">
            <img src="https://images.unsplash.com/photo-1572875527690-ea43631132f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a2F5YWslMjBoYW5naW5nJTIwd2FsbHxlbnwxfDB8fHwxNzkxNDQzNzQ0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A red canoe hung on a pale blue wall" width="1600" height="1067" loading="lazy" />
          </figure>
          <p className="m-text">A red canoe that comes out every August, and the paddles that go with it.</p>
        </li>
        <li className="nb__item nb__item--b">
          <p className="nb__door m-text-3" data-8b-motion="oval" style={{ '--oval-delay': "0.08s" } as CSSProperties}>
            <span className="m-oval">207<svg className="m-oval__ring" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="32" rx="97" ry="29" pathLength="1" /></svg></span>
          </p>
          <figure className="nb__photo" data-8b-motion="paste" style={{ '--paste-delay': "0.08s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1668996415041-8a6a1602a3a7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d2VkZGluZyUyMGRyZXNzJTIwaGFuZ2luZ3xlbnwxfDF8fHwxNzkxNDQzNzQ1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="A white wedding dress on a hanger under a skylight" width="1600" height="2248" loading="lazy" />
          </figure>
          <p className="m-text">A wedding dress, kept for a daughter who is nine.</p>
        </li>
        <li className="nb__item nb__item--c">
          <p className="nb__door m-text-3" data-8b-motion="oval" style={{ '--oval-delay': "0.16s" } as CSSProperties}>
            <span className="m-oval">033<svg className="m-oval__ring" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="32" rx="97" ry="29" pathLength="1" /></svg></span>
          </p>
          <figure className="nb__photo" data-8b-motion="paste" style={{ '--paste-delay': "0.16s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1786418288750-f3724c3f3320?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmlueWwlMjByZWNvcmRzJTIwY3JhdGV8ZW58MXwxfHx8MTc5MTQ0Mzc0M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A hand flicking through vinyl records in a black crate" width="1600" height="2406" loading="lazy" />
          </figure>
          <p className="m-text">Fourteen hundred records in alphabetical order, visited on Sunday mornings.</p>
        </li>
        <li className="nb__item nb__item--d">
          <p className="nb__door m-text-3" data-8b-motion="oval" style={{ '--oval-delay': "0s" } as CSSProperties}>
            <span className="m-oval">311<svg className="m-oval__ring" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="32" rx="97" ry="29" pathLength="1" /></svg></span>
          </p>
          <figure className="nb__photo" data-8b-motion="paste">
            <img src="https://images.unsplash.com/photo-1783345234038-abc1d201d305?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Zmxvd2VyJTIwYnVja2V0cyUyMHNob3B8ZW58MXwxfHx8MTc5MTQ0Mzc0Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" alt="Yellow chrysanthemums in a white florist's bucket on a blue chair" width="1600" height="2400" loading="lazy" />
          </figure>
          <p className="m-text">A florist's buckets, vases and ribbon, swapped over with the seasons.</p>
        </li>
        <li className="nb__item nb__item--e">
          <p className="nb__door m-text-3" data-8b-motion="oval" style={{ '--oval-delay': "0.08s" } as CSSProperties}>
            <span className="m-oval">420<svg className="m-oval__ring" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="100" cy="32" rx="97" ry="29" pathLength="1" /></svg></span>
          </p>
          <figure className="nb__photo" data-8b-motion="paste" style={{ '--paste-delay': "0.08s" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1762627105132-f6ed848a23bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXJjaGl2ZSUyMGJveGVzJTIwc2hlbHZlc3xlbnwxfDB8fHwxNzkxNDQzNzUxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=790&q=60" alt="Rows of white archive boxes on wooden shelves" width="1600" height="900" loading="lazy" />
          </figure>
          <p className="m-text">Nine years of a dental practice's paper files, in date order.</p>
        </li>
      </ul>
    </section>
  );
}
