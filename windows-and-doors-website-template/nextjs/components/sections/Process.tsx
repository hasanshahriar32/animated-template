import type { CSSProperties } from 'react';

/** process: four coloured bands, one per step, that rise from below and lie down in a stack: Survey, Drawings, Workshop, Fitting (animation: scene:process) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process" aria-labelledby="process-title">
      <div className="pr-head">
        <h2 className="m-text-3" id="process-title">From the first visit to the last bead of silicone</h2>
        <p className="m-text">Four steps, one crew, usually seven weeks from the day we measure.</p>
      </div>
      <div className="pr-track">
        <div className="pr-stage">
          <ol className="pr-bands" data-8b-items="" data-8b-fixed="4">
            <li className="pr-band" data-tone="1" style={{ '--process-li-pr-band-rotate-from': "5deg", '--process-li-pr-band-rotate-from-m': "3deg" } as CSSProperties}>
              <span className="m-text-4 pr-step">Step 1</span>
              <h3 className="m-text-6 pr-name">Survey</h3>
              <p className="m-text-7 pr-text">We measure every opening ourselves, inside and out, and post a written quote within five working days.</p>
            </li>
            <li className="pr-band" data-tone="2" style={{ '--process-li-pr-band-rotate-from': "-4.4deg", '--process-li-pr-band-rotate-from-m': "-2.64deg" } as CSSProperties}>
              <span className="m-text-4 pr-step">Step 2</span>
              <h3 className="m-text-6 pr-name">Drawings</h3>
              <p className="m-text-7 pr-text">You sign off a drawing of each frame: its sightlines, opening direction, glass and colour.</p>
            </li>
            <li className="pr-band" data-tone="3" style={{ '--process-li-pr-band-rotate-from': "3.8deg", '--process-li-pr-band-rotate-from-m': "2.28deg" } as CSSProperties}>
              <span className="m-text-4 pr-step">Step 3</span>
              <h3 className="m-text-6 pr-name">Workshop</h3>
              <p className="m-text-7 pr-text">Frames are cut, jointed, glazed and test-opened in Kelham Island, then wrapped for your house.</p>
            </li>
            <li className="pr-band" data-tone="4" style={{ '--process-li-pr-band-rotate-from': "-3.2deg", '--process-li-pr-band-rotate-from-m': "-1.92deg" } as CSSProperties}>
              <span className="m-text-4 pr-step">Step 4</span>
              <h3 className="m-text-6 pr-name">Fitting</h3>
              <p className="m-text-7 pr-text">The same crew fits them, usually in a day or two, and takes the old frames away for recycling.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
