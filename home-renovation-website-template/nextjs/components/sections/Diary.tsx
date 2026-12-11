import type { CSSProperties } from 'react';

/** diary: a two-page notebook of six weekly entries from one extension, with two taped photos (demo: Chorlton, weeks 1 to 11) */
export default function Diary() {
  return (
    <section id="diary" data-8b-section="diary" aria-labelledby="diary-title">
      <div className="dy-head">
        <div>
          <h2 id="diary-title" className="m-text-3">The site diary</h2>
          <p className="m-note" data-8b-motion="pencil">sent every friday, with photos</p>
        </div>
        <p className="m-text">Every client gets a weekly page from the site lead: what happened, what is next and what we need you to decide. Here are a few pages from an extension in Chorlton.</p>
      </div>
      <div className="dy-book">
        <div className="dy-page m-surface">
          <p className="m-note dy-margin" aria-hidden="true">the Okafors · no. 40</p>
          <ol className="dy-entries" data-8b-items=":scope > li">
            <li className="dy-entry">
              <h3 className="m-text-4">Week 1</h3>
              <p className="m-text">Skip on the road, letters through the neighbours' doors. Kitchen stripped back to brick and the old boiler gone.</p>
              <div className="dy-rule" data-8b-motion="rule" />
            </li>
            <li className="dy-entry">
              <h3 className="m-text-4">Week 2</h3>
              <p className="m-text">Footings dug and inspected. Building control signed them off on Thursday morning.</p>
              <div className="dy-rule" data-8b-motion="rule" />
            </li>
            <li className="dy-entry">
              <h3 className="m-text-4">Week 4</h3>
              <p className="m-text">The steel is in. The back wall has gone and the room suddenly feels twice the size.</p>
            </li>
          </ol>
          <figure className="dy-photo" data-8b-motion="snap">
            <div className="m-duo">
              <img src="https://images.unsplash.com/photo-1776821456681-305bdcd81096?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGxhc3RlcmVkJTIwd2FsbCUyMGVtcHR5JTIwcm9vbSUyMHJlbm92YXRpb258ZW58MXwwfHx8MTc5MTM2OTIwMHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" alt="An empty room stripped for renovation, with exposed brick and bare walls" width="1600" height="1067" loading="lazy" />
              <span className="m-duo__tone" aria-hidden="true" />
            </div>
            <figcaption className="m-note">week 1, stripped back</figcaption>
          </figure>
        </div>
        <div className="dy-page m-surface">
          <figure className="dy-photo dy-photo--b" data-8b-motion="snap" style={{ '--motion-snap-delay': "0.08s" } as CSSProperties}>
            <div className="m-duo">
              <img src="https://images.unsplash.com/photo-1641370957655-526287a6535a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YnVpbGRlciUyMG1lYXN1cmluZyUyMHdhbGwlMjB0YXBlfGVufDF8MHx8fDE3OTEzNjgwNzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=480&q=60" alt="A gloved hand cutting a sheet of plasterboard along a folding rule" width="1600" height="1067" loading="lazy" />
              <span className="m-duo__tone" aria-hidden="true" />
            </div>
            <figcaption className="m-note">week 9, boards cut to the plan</figcaption>
          </figure>
          <ol className="dy-entries" data-8b-items=":scope > li" start={4}>
            <li className="dy-entry">
              <h3 className="m-text-4">Week 6</h3>
              <p className="m-text">Glass roof on, first fix of wiring and pipes. It rained all Tuesday: the roof stayed dry.</p>
              <div className="dy-rule" data-8b-motion="rule" />
            </li>
            <li className="dy-entry">
              <h3 className="m-text-4">Week 9</h3>
              <p className="m-text">Plaster, then the floor. Units delivered and stacked in the front room under dust sheets.</p>
              <div className="dy-rule" data-8b-motion="rule" />
            </li>
            <li className="dy-entry">
              <h3 className="m-text-4">Week 11</h3>
              <p className="m-text">Worktops fitted. Snag walk with Amara and Tunde on Friday; four items on the list, all closed by Tuesday.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
