import type { CSSProperties } from 'react';

/** rewind: the monthly Rewind Friday night: a wordmark that glides in with colour ghosts and rewinds away, two photos and the event facts (animation: scene:rewind) */
export default function Rewind() {
  return (
    <section id="rewind" data-8b-section="rewind" aria-labelledby="rewind-title">
      <h2 className="m-text-4" id="rewind-title">
        <span className="rw__word" style={{ '--len': "6" } as CSSProperties}>Rewind</span>
        <span className="rw__sub">Fridays</span>
      </h2>
      <div className="rw__body">
        <div className="rw__pics">
          <div className="rw__pic rw__pic--1">
            <div className="m-photo">
              <img src="https://images.unsplash.com/photo-1680107011433-4b8d7d88cef7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHJvbGxlciUyMHNrYXRpbmd8ZW58MXwxfHx8MTc5MTM2NTU0NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" alt="A skater lacing up roller skates beside the rink under blue disco lights" width="2832" height="4240" loading="lazy" />
            </div>
          </div>
          <div className="rw__pic rw__pic--2">
            <div className="m-photo">
              <img src="https://images.unsplash.com/photo-1671118045619-45fc5f1fa2ed?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGRpc2NvJTIwYmFsbHxlbnwxfDB8fHwxNzkxMzY1NTQ5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=440&q=60" alt="A mirror ball throwing pink and violet light across a dark room" width="5901" height="3934" loading="lazy" />
            </div>
          </div>
        </div>
        <div className="rw__text">
          <p className="m-text-5">On the last Friday of every month the mats go to the wall, the mirror ball comes out and the studio turns into a roller rink, with an aerobics break every half hour.</p>
          <dl className="rw__facts">
            <dt className="m-text-3">Next</dt>
            <dd className="m-text">Friday 30 October</dd>
            <dt className="m-text-3">Time</dt>
            <dd className="m-text">7 pm to 10 pm, over-18s</dd>
            <dt className="m-text-3">Ticket</dt>
            <dd className="m-text">£8 with skates, £4 for Unlimited members</dd>
          </dl>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Get on the list</span>
          </a>
        </div>
      </div>
    </section>
  );
}
