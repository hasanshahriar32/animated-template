/** family: three people in a staggered row: portrait, name, role and a short bio */
export default function Family() {
  return (
    <section id="family" data-8b-section="family">
      <div className="wrap fm-head">
        <div className="fm-title">
          <h2 className="m-text-3" data-8b-motion="cutIn">The Marchettis, and Kieran</h2>
          {" "}
          <span className="m-badge" data-8b-motion="ellipse">
            <svg className="m-badge__ring" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="50" cy="25" rx="48" ry="22" pathLength="1" />
            </svg>
            <span className="m-badge__label">Two generations</span>
          </span>
        </div>
        <p className="m-text-6">Gino still cuts keys on Saturdays. The vans are run by his kids, and the apprentice is learning the way they did: at the bench first.</p>
      </div>
      <ul className="wrap fm-list" data-8b-items="">
        <li className="fm-person">
          <figure className="fm-photo" data-8b-motion="plateIn">
            <img src="https://images.unsplash.com/photo-1782592273205-79464873af31?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d29tYW4lMjBtZWNoYW5pYyUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NjI1MzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Lucia Marchetti in work overalls, holding a drill in the workshop" width="1600" height="2130" loading="lazy" />
          </figure>
          <h3 className="m-text-3 fm-name">Lucia</h3>
          <p className="m-text-2 fm-role">Safes and access control</p>
          <p className="m-text fm-bio">Lucia could read a safe dial before she could drive. She runs the commercial side: safes, master-key systems and the keypads on half the cafés in Norwood.</p>
        </li>
        <li className="fm-person">
          <figure className="fm-photo" data-8b-motion="plateIn">
            <img src="https://images.unsplash.com/photo-1700059785740-ebdb745731e8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8eW91bmclMjBtYW4lMjB3b3JrJTIwamFja2V0JTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTU1MjkxNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Dom Marchetti in a brown work jacket and glasses" width="1600" height="2400" loading="lazy" />
          </figure>
          <h3 className="m-text-3 fm-name">Dom</h3>
          <p className="m-text-2 fm-role">Lockouts and the night shift</p>
          <p className="m-text fm-bio">Dom takes most of the after-hours calls. Calm on the phone, quick at the door, and fussy about leaving it closing properly.</p>
        </li>
        <li className="fm-person">
          <figure className="fm-photo" data-8b-motion="plateIn">
            <img src="https://images.unsplash.com/photo-1614321375197-c5083895b054?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8eW91bmclMjBtYW4lMjB3b3JrJTIwamFja2V0JTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTU1MjkxNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Kieran Walsh, the apprentice, in a blue zip jacket" width="1600" height="2170" loading="lazy" />
          </figure>
          <h3 className="m-text-3 fm-name">Kieran</h3>
          <p className="m-text-2 fm-role">Apprentice, third year</p>
          <p className="m-text fm-bio">Kieran came from a hardware counter, like Gino did. He cuts most of the keys in the workshop and is learning the safe work from Lucia.</p>
        </li>
      </ul>
    </section>
  );
}
