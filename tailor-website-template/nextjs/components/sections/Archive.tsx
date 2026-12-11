/** archive: a photo cut into five bands that slide into register, with a paragraph and three terms (animation: scene:archive-bands) */
export default function Archive() {
  return (
    <section id="archive" className="ar" data-8b-section="archive">
      <figure className="m-pill ar-photo">
        <img src="https://images.unsplash.com/photo-1721664195489-7448042bf305?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cGFwZXIlMjBzZXdpbmclMjBwYXR0ZXJufGVufDF8MHx8fDE3OTE0MDUwOTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A cutter tracing the curve of a pattern on dotted paper, shears beside it" width="3936" height="2624" loading="lazy" />
      </figure>
      <div className="ar-text">
        <h2 className="m-text-5" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Your pattern stays with us</h2>
        <p className="m-text">The brown-paper pattern cut for your first suit hangs in our archive for as long as you wear Haldane. Reorder by letter, have it adjusted after a change of shape, or hand it down.</p>
        <ul className="ar-terms" data-8b-items=":scope > li">
          <li>
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <span className="m-text-2">Reorders with a single fitting</span>
          </li>
          <li>
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <span className="m-text-2">Free alterations for the first year</span>
          </li>
          <li>
            <span className="m-spark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z" />
              </svg>
            </span>
            <span className="m-text-2">Repairs and repressing at cost, for life</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
