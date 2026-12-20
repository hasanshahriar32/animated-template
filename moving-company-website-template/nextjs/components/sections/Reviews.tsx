import type { CSSProperties } from 'react';

/** reviews: heading beside four review sheets that stack like papers (animation: scene:reviews-stack) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <div className="rv__head">
        <h2 className="rv__title m-text-3">After the move</h2>
        <p className="m-text">What people wrote to us once the boxes were flat.</p>
      </div>
      <div className="rv__stack" data-8b-items="" data-8b-fixed="4">
        <blockquote className="rv__sheet" style={{ '--i': "0" } as CSSProperties}>
          <p className="m-text-2">“They carried a sofa down four flights that two other firms said would have to come out of the window.”</p>
          <footer className="rv__who">
            <p className="m-text-5">Aisha R.</p>
            <p className="m-text-4">Marchmont / Gorgie</p>
          </footer>
        </blockquote>
        <blockquote className="rv__sheet" style={{ '--i': "1" } as CSSProperties}>
          <p className="m-text-2">“The same two people packed us on Thursday and unpacked us on Friday. They remembered which box had the kettle.”</p>
          <footer className="rv__who">
            <p className="m-text-5">Tom and Ewan</p>
            <p className="m-text-4">Leith / Portobello</p>
          </footer>
        </blockquote>
        <blockquote className="rv__sheet" style={{ '--i': "2" } as CSSProperties}>
          <p className="m-text-2">“Our studio had forty canvases and not one corner was touched. The condition notes were better than ours.”</p>
          <footer className="rv__who">
            <p className="m-text-5">Morven Studio</p>
            <p className="m-text-4">Dalry / Leith Walk</p>
          </footer>
        </blockquote>
        <blockquote className="rv__sheet" style={{ '--i': "3" } as CSSProperties}>
          <p className="m-text-2">“Fixed price meant fixed price. The keys came three hours late and the invoice didn’t change.”</p>
          <footer className="rv__who">
            <p className="m-text-5">Priya S.</p>
            <p className="m-text-4">Newington / Trinity</p>
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
