import type { CSSProperties } from 'react';

/** opening: first screen: the heading "Come alone. Leave with a crew.", two paragraphs, two buttons and a ring of eight student portraits with a note (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-b-track">
        <div className="op-b">
          <div className="op-b__copy">
            <h1 id="opening-title" className="op-b__title m-text-2">Come alone. Leave with a crew.</h1>
            <p className="m-text">Every class starts in a circle, and partners change with every song. By the cool-down you have danced with the whole room, and nobody stands at the side watching.</p>
            <p className="m-text-6">Classes of 12 to 20 · ages 18 to 80 · trainers and water, nothing else to buy</p>
            <div className="op-b__cta">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a free first class</span>
              </a>
              <a className="m-link" href="#first-class">How a first class goes</a>
            </div>
          </div>
          <div className="op-ring" data-8b-items=":scope > .op-face" data-8b-fixed="8">
            <svg className="op-ring__line" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="49" pathLength="1" />
            </svg>
            {" "}
            <figure className="op-face m-frame" style={{ '--i': "0" } as CSSProperties}>
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1657152042407-64b755c7558a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bGF1Z2hpbmclMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDJ8fHwxNzkxNDA1MDY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Smiling student, Tuesday salsa" width="800" height="889" />
            </figure>
            <figure className="op-face m-frame" style={{ '--i': "1" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1702207761808-ed9844a23b8c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bGF1Z2hpbmclMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDJ8fHwxNzkxNDA1MDY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Laughing student, Thursday swing" width="800" height="822" />
            </figure>
            <figure className="op-face m-frame" style={{ '--i': "2" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1621802480244-412824a13680?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bGF1Z2hpbmclMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDJ8fHwxNzkxNDA1MDY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Student smiling over her shoulder, heels class" width="800" height="780" />
            </figure>
            <figure className="op-face m-frame" style={{ '--i': "3" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1622012070740-4f753ebb9bad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGF1Z2hpbmclMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDJ8fHwxNzkxNDA1MDY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Student in a crew-neck T-shirt, Monday hip-hop" width="800" height="800" />
            </figure>
            <figure className="op-face m-frame" style={{ '--i': "4" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1669334179658-7098a164bdea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8bGF1Z2hpbmclMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDJ8fHwxNzkxNDA1MDY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Student laughing with her eyes closed, bachata" width="800" height="869" loading="lazy" />
            </figure>
            <figure className="op-face m-frame" style={{ '--i': "5" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1711206367381-b464d4a738a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bGF1Z2hpbmclMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDJ8fHwxNzkxNDA1MDY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Student with long hair, contemporary" width="800" height="800" />
            </figure>
            <figure className="op-face m-frame" style={{ '--i': "6" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1658932447761-8a59cd02d201?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cG9ydHJhaXQlMjBvbGRlciUyMHdvbWFuJTIwc21pbGluZyUyMHN0dWRpb3xlbnwxfDJ8fHwxNzkxNDA1MDY4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Student with long fair hair, salsa" width="800" height="800" />
            </figure>
            <figure className="op-face m-frame" style={{ '--i': "7" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1768247695912-ed8f44d62649?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cG9ydHJhaXQlMjBvbGRlciUyMHdvbWFuJTIwc21pbGluZyUyMHN0dWRpb3xlbnwxfDJ8fHwxNzkxNDA1MDY4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Student with her hands near her face, swing" width="800" height="800" />
            </figure>
            <p className="op-ring__label m-text-3">Partners change every song</p>
          </div>
        </div>
      </div>
    </section>
  );
}
