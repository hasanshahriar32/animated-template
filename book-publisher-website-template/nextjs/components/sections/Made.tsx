import type { CSSProperties } from 'react';

/** made-to-keep: a pinned panel where four giant words show a marbled endpaper through them, then four notes on how the books are made (animation: scene:through) */
export default function Made() {
  return (
    <section id="made" data-8b-section="made-to-keep" aria-labelledby="made-title">
      <div className="made__head">
        <h2 className="m-text-2" id="made-title" data-8b-motion="rise" data-8b-split="lines">Made to be kept</h2>
        <p>Every Octavo book is printed by a family press in Otley and finished by hand in runs of two thousand, so it can be read hard, lent often and kept for good.</p>
      </div>
      <div className="made__track">
        <div className="made__stage">
          <div className="made__panel">
            <img className="made__photo" src="https://images.unsplash.com/photo-1690268473978-d2e465e094a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFyYmxlZCUyMHBhcGVyfGVufDF8MHx8fDE3OTE0NzE0ODd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1280&q=60" width="4113" height="2571" alt="" loading="lazy" />
            {" "}
            <div className="made__words" data-8b-items="">
              <p className="made__row m-text-7" style={{ '--len': "5" } as CSSProperties}>Sewn.</p>
              <p className="made__row m-text-7" style={{ '--len': "9" } as CSSProperties}>Uncoated.</p>
              <p className="made__row m-text-7" style={{ '--len': "5" } as CSSProperties}>Lent.</p>
              <p className="made__row m-text-7" style={{ '--len': "5" } as CSSProperties}>Kept.</p>
            </div>
          </div>
        </div>
      </div>
      <ol className="made__notes" data-8b-items="">
        <li className="made__note m-text-5">Thread-sewn sections lie flat on a table and outlast glue by decades.</li>
        <li className="made__note m-text-5">Cream uncoated paper takes a pencil, so the margins can argue back.</li>
        <li className="made__note m-text-5">A lending page at the back collects the names each copy passes through.</li>
        <li className="made__note m-text-5">No book goes out of print while we are here to reprint it.</li>
      </ol>
    </section>
  );
}
