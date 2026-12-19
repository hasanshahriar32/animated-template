/** reviews: three review cards, each with a portrait, a quote, a name and a role, stacking as you scroll (animation: scene:stack) */
export default function Reviews() {
  return (
    <section id="reviews" className="m-surface" data-8b-section="reviews" aria-labelledby="reviews-title">
      <div className="rv-head">
        <h2 className="m-text-3" id="reviews-title"><span className="is-muted">Said on site,</span> and after we left.</h2>
        <p className="m-text">From the people who climbed it, paid for it and lived under it.</p>
      </div>
      <ul className="rv-stack" data-8b-items="" data-8b-fixed="3">
        <li className="rv-card">
          <figure>
            <img src="https://images.unsplash.com/photo-1722898414188-df8e94b0cfee?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNvbnN0cnVjdGlvbiUyMHdvcmtlciUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NjU1NDZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=490&q=60" width="1600" height="2400" alt="A site manager in a hi-vis jacket and beanie sitting on a low wall" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-4">“They had the façade up and tagged two days ahead of our programme. When the architect moved a window opening, the gang was back the next morning to alter the lift.”</p>
            <footer className="rv-who">
              <strong className="m-text-5">Dean Whitaker</strong>
              <span className="m-text-6">Site manager, Harcastle Build</span>
            </footer>
          </blockquote>
        </li>
        <li className="rv-card">
          <figure>
            <img src="https://images.unsplash.com/photo-1716037991590-c975184b37df?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwbWFuYWdlciUyMHBvcnRyYWl0fGVufDF8MHx8fDE3OTE0NjYwMjF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=790&q=60" width="1600" height="900" alt="An asset manager in a white hard hat checking a drawing against a clear sky" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-4">“We replace roofs on occupied estates all year. Baylift's crews talk to residents, keep the gardens tidy and never leave a ladder up overnight.”</p>
            <footer className="rv-who">
              <strong className="m-text-5">Priya Lund</strong>
              <span className="m-text-6">Asset manager, Aire Valley Homes</span>
            </footer>
          </blockquote>
        </li>
        <li className="rv-card">
          <figure>
            <img src="https://images.unsplash.com/photo-1780291658226-ba4593591445?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aG9tZW93bmVyJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8MXx8fDE3OTE0NjYwMjV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=490&q=60" width="1600" height="2400" alt="A smiling woman in a brown jumper outside her house" loading="lazy" />
          </figure>
          <blockquote>
            <p className="m-text-4">“A chimney rebuild sounded like weeks of upheaval. They put up a tidy little tower on the Tuesday and it was gone by the following Friday.”</p>
            <footer className="rv-who">
              <strong className="m-text-5">Hannah Booth</strong>
              <span className="m-text-6">Homeowner, Headingley</span>
            </footer>
          </blockquote>
        </li>
      </ul>
    </section>
  );
}
