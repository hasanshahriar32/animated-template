import type { CSSProperties } from 'react';

/** first-week: four numbered steps in a stepped list under a heading and a photo (demo: a phone call, a visit at home, meet your carers, the first visit) */
export default function Start() {
  return (
    <section id="start" data-8b-section="first-week">
      <div className="wrap">
        <div className="start-head">
          <h2 className="m-text-3" data-8b-motion="hush" style={{ '--hush-color-1-from': "35", '--hush-color-2-from': "35", '--hush-color-3-from': "35", '--hush-color-1-to': "104", '--hush-color-2-to': "104", '--hush-color-3-to': "104" } as CSSProperties}>The first week, <span className="m-hush">step by step.</span></h2>
          <div className="start-photo m-frame" data-8b-motion="settle">
            <img src="https://images.unsplash.com/photo-1664464683199-1b117efc42f2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c2VuaW9yJTIwaGFuZHMlMjBob2xkaW5nJTIwdGVhJTIwY3VwfGVufDF8MHx8fDE3OTE0NzExODl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A cup of tea held across a table beside a plant" width="1600" height="1067" loading="lazy" />
          </div>
        </div>
        <ol className="start-steps" data-8b-items="" data-8b-motion="rise" data-8b-enter="86%">
          <li>
            <span className="start-num">1</span>
            <h3 className="m-text-5">A phone call</h3>
            <p className="m-text">Tell us about the day as it is now. Twenty minutes, no forms to fill in.</p>
          </li>
          <li>
            <span className="start-num">2</span>
            <h3 className="m-text-5">A visit at home</h3>
            <p className="m-text">Our care lead comes round for an hour and writes the plan with you, in your own words.</p>
          </li>
          <li>
            <span className="start-num">3</span>
            <h3 className="m-text-5">Meet your carers</h3>
            <p className="m-text">Your two or three carers come for a cup of tea before the first visit, so nobody is a stranger.</p>
          </li>
          <li>
            <span className="start-num">4</span>
            <h3 className="m-text-5">The first visit</h3>
            <p className="m-text">Then a review after two weeks, and again whenever something changes.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
