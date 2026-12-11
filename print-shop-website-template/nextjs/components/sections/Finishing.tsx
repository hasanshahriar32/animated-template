import type { CSSProperties } from 'react';

/** finishing: four finishing panels that unfold from a tight zig-zag into one flat strip (animation: scene:finishing) */
export default function Finishing() {
  return (
    <section id="finishing" data-8b-section="finishing" aria-labelledby="finishing-title">
      <div className="fn-stage">
        <div className="fn-head">
          <h2 className="m-text-3" id="finishing-title">Fold it, stitch it, bind it, trim it.</h2>
          <p className="m-text-5">Finishing happens on the back bench, by hand and by machine, while you wait for most jobs.</p>
        </div>
        <ol className="fn-strip" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="fn-panel" style={{ '--finishing-li-fn-panel-translate-from': "103.821%", '--finishing-li-fn-panel-translate-from-2': "79.579%" } as CSSProperties}>
            <figure className="fn-photo">
              <img src="https://images.unsplash.com/photo-1769893715447-8f12c382e49c?ixid=M3w0Mzc5fDB8MXxhbGx8fHx8fHx8fHwxNzk0MTU5NjkwfA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" alt="Folded leaflets standing on a dark table, with brochures stacked below" width="800" height="534" loading="lazy" />
            </figure>
            <div className="fn-cap">
              <h3 className="m-text-6">Fold</h3>
              <p className="m-text">Half, letter, Z and concertina folds, creased first so card never cracks.</p>
            </div>
          </li>
          <li className="fn-panel" style={{ '--finishing-li-fn-panel-translate-from': "34.605%", '--finishing-li-fn-panel-translate-from-2': "26.526%" } as CSSProperties}>
            <figure className="fn-photo">
              <img src="https://images.unsplash.com/photo-1630448925000-f014372affc7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Ym9va2JpbmRpbmd8ZW58MXwwfHx8MTc5MTQ2NjkxM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" alt="A hand-stitched booklet with a black cover standing open" width="800" height="534" loading="lazy" />
            </figure>
            <div className="fn-cap">
              <h3 className="m-text-6">Stitch</h3>
              <p className="m-text">Saddle stitching for zines and programmes up to 64 pages.</p>
            </div>
          </li>
          <li className="fn-panel" style={{ '--finishing-li-fn-panel-translate-from': "-34.607%", '--finishing-li-fn-panel-translate-from-2': "-26.526%" } as CSSProperties}>
            <figure className="fn-photo">
              <img src="https://images.unsplash.com/photo-1590410684548-807410022ef6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGJvb2tiaW5kaW5nfGVufDF8MHx8fDE3OTE0NjY5MTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A stack of wire-bound notebooks seen from the spine" width="800" height="600" loading="lazy" />
            </figure>
            <div className="fn-cap">
              <h3 className="m-text-6">Bind</h3>
              <p className="m-text">Wire and comb binding that lies flat on a desk or a music stand.</p>
            </div>
          </li>
          <li className="fn-panel" style={{ '--finishing-li-fn-panel-translate-from': "-103.816%", '--finishing-li-fn-panel-translate-from-2': "-79.579%" } as CSSProperties}>
            <figure className="fn-photo">
              <img src="https://images.unsplash.com/photo-1693658353360-10f7326e7113?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGFwZXIlMjBjdXR0ZXJ8ZW58MXwwfHx8MTc5MTU2NzcyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" alt="A paper trimmer cutting a sheet of red card on a green mat" width="800" height="532" loading="lazy" />
            </figure>
            <div className="fn-cap">
              <h3 className="m-text-6">Trim</h3>
              <p className="m-text">Guillotined to the line with bleed, corners rounded on request.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
