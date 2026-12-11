/** curriculum: a pinned horizontal track of five course modules with a strip of 24 week squares that fill in (animation: scene:course) */
export default function Course() {
  return (
    <section id="course" data-8b-section="curriculum" aria-labelledby="course-title">
      <div className="course__stage">
        <div className="wrap course__head">
          <h2 id="course-title" className="m-text-3">Twenty-four weeks. Five modules. One real product.</h2>
          <p className="m-text course__lead">Each module ends with something that works and that someone outside the school uses. There are no exams; you ship.</p>
        </div>
        <ol className="course__track" data-8b-items=":scope > li">
          <li className="mod mod--1">
            <div className="mod__planes" aria-hidden="true">
              <span className="mod__plane" />
              <span className="mod__plane mod__plane--2" />
            </div>
            <div className="mod__text">
              <span className="m-badge">Weeks 1–5</span>
              {" "}
              <h3 className="m-text-7">Foundations</h3>
              <p className="m-text">HTML, CSS and JavaScript from the first line, with a mentor beside you on the very first night.</p>
              <p className="mod__build">
                <span className="m-text-4">You build</span>
                <span className="m-text">A page for a real local shop, live by week five.</span>
              </p>
            </div>
            <figure className="mod__photo">
              <img src="https://images.unsplash.com/photo-1743090661056-e51700546169?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGNvZGUlMjBvbiUyMHNjcmVlbiUyMGRhcmt8ZW58MXwwfHx8MTc5MTU3MTA5Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" width="6000" height="4000" alt="Close-up of a screen of JavaScript in a code editor" loading="lazy" />
            </figure>
          </li>
          <li className="mod mod--2">
            <div className="mod__planes" aria-hidden="true">
              <span className="mod__plane" />
              <span className="mod__plane mod__plane--2" />
            </div>
            <div className="mod__text">
              <span className="m-badge">Weeks 6–10</span>
              {" "}
              <h3 className="m-text-7">Interfaces</h3>
              <p className="m-text">React, accessibility and design systems, tested with real people rather than with a checklist.</p>
              <p className="mod__build">
                <span className="m-text-4">You build</span>
                <span className="m-text">A booking flow that works with a screen reader.</span>
              </p>
            </div>
            <figure className="mod__photo">
              <img src="https://images.unsplash.com/photo-1735639013995-086e648eaa38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjZ8fHN0aWNreSUyMG5vdGVzJTIwd2FsbCUyMHBsYW5uaW5nfGVufDF8MHx8fDE3OTE1NzEwOTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" width="3000" height="2000" alt="A wall of sticky notes mapping the screens of an app" loading="lazy" />
            </figure>
          </li>
          <li className="mod mod--3">
            <div className="mod__planes" aria-hidden="true">
              <span className="mod__plane" />
              <span className="mod__plane mod__plane--2" />
            </div>
            <div className="mod__text">
              <span className="m-badge">Weeks 11–15</span>
              {" "}
              <h3 className="m-text-7">Data &amp; servers</h3>
              <p className="m-text">Node, SQL, APIs and sign-in: the half of the work nobody sees until it breaks.</p>
              <p className="mod__build">
                <span className="m-text-4">You build</span>
                <span className="m-text">The back end your booking flow has been waiting for.</span>
              </p>
            </div>
            <figure className="mod__photo">
              <img src="https://images.unsplash.com/photo-1687603858673-a08a2dc2302c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fGNvZGUlMjBvbiUyMHNjcmVlbiUyMGRhcmt8ZW58MXwwfHx8MTc5MTU3MTA5Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" width="6240" height="4160" alt="A monitor full of server logs in a dim room" loading="lazy" />
            </figure>
          </li>
          <li className="mod mod--4">
            <div className="mod__planes" aria-hidden="true">
              <span className="mod__plane" />
              <span className="mod__plane mod__plane--2" />
            </div>
            <div className="mod__text">
              <span className="m-badge">Weeks 16–19</span>
              {" "}
              <h3 className="m-text-7">Working in a team</h3>
              <p className="m-text">Git, code review, testing and two-week sprints with a product owner who changes her mind.</p>
              <p className="mod__build">
                <span className="m-text-4">You build</span>
                <span className="m-text">A feature inside a codebase you didn't write.</span>
              </p>
            </div>
            <figure className="mod__photo">
              <img src="https://images.unsplash.com/photo-1752650735922-7ae07fc9df64?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fHN0aWNreSUyMG5vdGVzJTIwd2FsbCUyMHBsYW5uaW5nfGVufDF8MHx8fDE3OTE1NzEwOTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" width="3800" height="2138" alt="A woman sorts sticky notes on a glass wall during a planning session" loading="lazy" />
            </figure>
          </li>
          <li className="mod mod--5">
            <div className="mod__planes" aria-hidden="true">
              <span className="mod__plane" />
              <span className="mod__plane mod__plane--2" />
            </div>
            <div className="mod__text">
              <span className="m-badge">Weeks 20–24</span>
              {" "}
              <h3 className="m-text-7">Capstone</h3>
              <p className="m-text">Four of you, one real client from Sheffield, five weeks, and a demo night in front of employers.</p>
              <p className="mod__build">
                <span className="m-text-4">You build</span>
                <span className="m-text">Software an organisation keeps using after you've gone.</span>
              </p>
            </div>
            <figure className="mod__photo">
              <img src="https://images.unsplash.com/photo-1733222764895-9bf3a19162fe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHByZXNlbnRhdGlvbiUyMGRlbW8lMjBhdWRpZW5jZXxlbnwxfDB8fHwxNzkxNTcxMDk2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" width="6000" height="4000" alt="An audience in a darkened room watches a project on a big screen" loading="lazy" />
            </figure>
          </li>
        </ol>
        <div className="wrap course__weeks">
          <ol className="weeks" aria-hidden="true" data-8b-items=":scope > li">
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
            <li />
          </ol>
          <p className="m-text-4 weeks__ends">
            <span>Week one</span>
            <span>Demo night</span>
          </p>
        </div>
      </div>
    </section>
  );
}
