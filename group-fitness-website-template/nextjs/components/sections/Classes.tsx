import type { CSSProperties } from 'react';

/** classes: seven classes as a list of big names where the row in the middle of the screen is lit with a lime band, a photo and details (animation: scene:classes) */
export default function Classes() {
  return (
    <section id="classes" data-8b-section="classes" aria-labelledby="classes-title">
      <span className="cl__st cl__st--1" data-8b-motion="spin" data-turn="200" aria-hidden="true" style={{ '--spin-rotate-from': "-100deg", '--spin-rotate-to': "100deg" } as CSSProperties}>
        <svg className="m-sticker-4" aria-hidden="true" focusable="false">
          <use href="#st-arc" />
        </svg>
      </span>
      {" "}
      <span className="cl__st cl__st--2" data-8b-motion="spin" data-turn="-160" aria-hidden="true" style={{ '--spin-rotate-from': "80deg", '--spin-rotate-to': "-80deg" } as CSSProperties}>
        <svg className="m-sticker-3" aria-hidden="true" focusable="false">
          <use href="#st-bolt" />
        </svg>
      </span>
      {" "}
      <div className="cl__head">
        <h2 className="m-text-2" id="classes-title" data-8b-motion="rise" data-8b-items=":scope > span"><span>Seven classes.</span> <span>Pick your noise.</span></h2>
        <p className="m-text-5">Every class runs fifty minutes or less, every level is welcome, and every coach will show you the easy version first.</p>
      </div>
      <ol className="cl__list" data-8b-items=":scope > .cl__row">
        <li className="cl__row">
          <div className="cl__meta">
            <p className="m-text-3">50 min · All levels</p>
            <p className="m-text">The original: a low platform, eight-count combos and the songs your parents danced to.</p>
          </div>
          <h3 className="cl__name m-text-2">
            <span className="cl__band" aria-hidden="true" />
            <span className="cl__label">Step &amp; Sweat</span>
          </h3>
          <div className="cl__pic m-photo">
            <img src="https://images.unsplash.com/photo-1619107372089-9b05ed524774?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YWVyb2JpY3MlMjBjbGFzc3xlbnwxfDB8fHwxNzkxMzY1NTIxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" alt="A group of women stepping forward together across a sunlit wooden studio floor" width="3089" height="2048" loading="lazy" />
          </div>
        </li>
        <li className="cl__row">
          <div className="cl__meta">
            <p className="m-text-3">45 min · Medium</p>
            <p className="m-text">Simple routines built up four moves at a time. Nobody’s watching; everyone’s grinning.</p>
          </div>
          <h3 className="cl__name m-text-2">
            <span className="cl__band" aria-hidden="true" />
            <span className="cl__label">Dance Cardio</span>
          </h3>
          <div className="cl__pic m-photo">
            <img src="https://images.unsplash.com/photo-1787647090390-890c94512cee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JvdXAlMjBmaXRuZXNzJTIwaGlnaCUyMGZpdmV8ZW58MXwwfHx8MTc5MTM2NTY0OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" alt="A class holding a balance pose in front of a wall painted with orange and teal triangles" width="3840" height="2160" loading="lazy" />
          </div>
        </li>
        <li className="cl__row">
          <div className="cl__meta">
            <p className="m-text-3">50 min · High</p>
            <p className="m-text">Pads, gloves and three-minute rounds. Hit hard, breathe out, repeat.</p>
          </div>
          <h3 className="cl__name m-text-2">
            <span className="cl__band" aria-hidden="true" />
            <span className="cl__label">Box Burn</span>
          </h3>
          <div className="cl__pic m-photo">
            <img src="https://images.unsplash.com/photo-1583187856683-dddad0e87f79?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGJveGluZyUyMGNsYXNzfGVufDF8MHx8fDE3OTEzNjU1NDJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" alt="Two women working on boxing pads, one in blue gloves laughing" width="3000" height="2000" loading="lazy" />
          </div>
        </li>
        <li className="cl__row">
          <div className="cl__meta">
            <p className="m-text-3">60 min · Medium</p>
            <p className="m-text">Balance, glide and core work on quad skates. Skates and pads to borrow at the desk.</p>
          </div>
          <h3 className="cl__name m-text-2">
            <span className="cl__band" aria-hidden="true" />
            <span className="cl__label">Skate Fit</span>
          </h3>
          <div className="cl__pic m-photo">
            <img src="https://images.unsplash.com/photo-1612643152502-ed3e2ec346bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHJvbGxlciUyMHNrYXRpbmd8ZW58MXwxfHx8MTc5MTM2NTU0NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=100&q=60" alt="A quad roller skate seen from below against a wall of bright stripes" width="2316" height="3088" loading="lazy" />
          </div>
        </li>
        <li className="cl__row">
          <div className="cl__meta">
            <p className="m-text-3">45 min · Medium</p>
            <p className="m-text">Light dumbbells, lots of reps and a beat that keeps you honest.</p>
          </div>
          <h3 className="cl__name m-text-2">
            <span className="cl__band" aria-hidden="true" />
            <span className="cl__label">Pump</span>
          </h3>
          <div className="cl__pic m-photo">
            <img src="https://images.unsplash.com/photo-1597460970331-f3e7c941f4e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cmV0cm8lMjB3b3Jrb3V0fGVufDF8MHx8fDE3OTEzNjU1NDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" alt="A woman in blue leggings pressing two pink dumbbells forward by a big window" width="5760" height="3840" loading="lazy" />
          </div>
        </li>
        <li className="cl__row">
          <div className="cl__meta">
            <p className="m-text-3">30 min · High</p>
            <p className="m-text">Ropes, hops and short sprints. Half an hour that feels like a full set.</p>
          </div>
          <h3 className="cl__name m-text-2">
            <span className="cl__band" aria-hidden="true" />
            <span className="cl__label">Jump</span>
          </h3>
          <div className="cl__pic m-photo">
            <img src="https://images.unsplash.com/photo-1682531024622-e3eb89bc6fb9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8anVtcCUyMHJvcGV8ZW58MXwxfHx8MTc5MTM2NTU0NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=100&q=60" alt="A woman skipping with a rope in front of a blue gym wall" width="4000" height="6000" loading="lazy" />
          </div>
        </li>
        <li className="cl__row">
          <div className="cl__meta">
            <p className="m-text-3">40 min · Easy</p>
            <p className="m-text">Long holds and slow breathing to put everything back where it was.</p>
          </div>
          <h3 className="cl__name m-text-2">
            <span className="cl__band" aria-hidden="true" />
            <span className="cl__label">Stretch &amp; Unwind</span>
          </h3>
          <div className="cl__pic m-photo">
            <img src="https://images.unsplash.com/photo-1599447421321-1c96150f0f6b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3RyZXRjaGluZyUyMGNsYXNzfGVufDF8MHx8fDE3OTEzNjU1NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=130&q=60" alt="Three women in a triangle pose on pink mats in a bright wooden studio" width="5616" height="3744" loading="lazy" />
          </div>
        </li>
      </ol>
    </section>
  );
}
