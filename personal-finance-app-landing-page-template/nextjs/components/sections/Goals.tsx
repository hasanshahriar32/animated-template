import type { CSSProperties } from 'react';

/** goals: three savings goals as photos that come into focus with the money saved (demo: Lisbon in May, a road bike, three months of rent) (animation: scene:goals) */
export default function Goals() {
  return (
    <section id="goals" data-8b-section="goals">
      <div className="goals__head">
        <h2 className="m-text-3">Goals come into focus as you fill them.</h2>
        <p className="m-text-6">Name a goal, pick a date, and Allot sets a little aside every payday. The picture fills in with the money.</p>
      </div>
      <ul className="goals__list" data-8b-items="">
        <li className="goal goal--lisbon" style={{ '--fill': ".69" } as CSSProperties}>
          <figure className="goal__photo">
            <img src="https://images.unsplash.com/photo-1706084737568-90766c6dfdf7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGxpc2JvbiUyMHN0cmVldCUyMHRyYW18ZW58MXwxfHx8MTc5MTQ2MjY0Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=610&amp;q=60" alt="A yellow tram climbing a narrow Lisbon street towards the river" width="1200" height="1600" loading="lazy" />
          </figure>
          <div className="goal__text">
            <h3 className="m-text-4">Lisbon in May</h3>
            <p className="goal__sum m-text"><span>$1,240</span> of $1,800</p>
            {" "}
            <span className="goal__bar" aria-hidden="true">
              <span className="goal__progress" />
            </span>
          </div>
        </li>
        <li className="goal goal--bike" style={{ '--fill': ".84" } as CSSProperties}>
          <figure className="goal__photo">
            <img src="https://images.unsplash.com/photo-1724832644989-717c936ee267?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cm9hZCUyMGJpa2UlMjBsZWFuaW5nJTIwd2FsbHxlbnwxfDF8fHwxNzkxNDYyNjQ3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A road bike leaning against an old wooden door in a stone wall" width="1600" height="1200" loading="lazy" />
          </figure>
          <div className="goal__text">
            <h3 className="m-text-4">A road bike</h3>
            <p className="goal__sum m-text"><span>$760</span> of $900</p>
            {" "}
            <span className="goal__bar" aria-hidden="true">
              <span className="goal__progress" />
            </span>
          </div>
        </li>
        <li className="goal goal--cushion" style={{ '--fill': ".7" } as CSSProperties}>
          <figure className="goal__photo">
            <img src="https://images.unsplash.com/photo-1771627278983-b07eb108e475?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cXVpZXQlMjBsaXZpbmclMjByb29tJTIwcGxhbnRzJTIwc3VubGlnaHR8ZW58MXwwfHx8MTc5MTQ2MjY0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Sunlight through blinds falling on a sofa with a red throw" width="1600" height="1200" loading="lazy" />
          </figure>
          <div className="goal__text">
            <h3 className="m-text-4">Three months of rent</h3>
            <p className="goal__sum m-text"><span>$6,300</span> of $9,000</p>
            {" "}
            <span className="goal__bar" aria-hidden="true">
              <span className="goal__progress" />
            </span>
          </div>
        </li>
      </ul>
    </section>
  );
}
