/** promise: re-clean guarantee with a five-item check list and a photo that a blade wipes clean from foggy to clear (animation: scene:promise) */
export default function Promise() {
  return (
    <section id="promise" data-8b-section="promise">
      <div className="wrap promise__grid">
        <div className="promise__copy">
          <h2 className="m-text-3">Spotless, or we come back.</h2>
          <p className="m-text-4">If a room doesn't feel right, tap it in the app within 48 hours. The same crew returns and cleans it again, free.</p>
          <ul className="promise__checks" data-8b-items="" data-8b-fixed="5">
            <li className="m-check">
              <svg className="m-check__mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <span>Vetted, trained and insured crews</span>
            </li>
            <li className="m-check">
              <svg className="m-check__mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <span>Free re-clean within 48 hours</span>
            </li>
            <li className="m-check">
              <svg className="m-check__mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <span>Plant-based products by default</span>
            </li>
            <li className="m-check">
              <svg className="m-check__mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <span>Keys kept in a coded lock box</span>
            </li>
            <li className="m-check">
              <svg className="m-check__mark" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              <span>The same crew, or you choose</span>
            </li>
          </ul>
          {" "}
          <a className="m-link" href="#faq">How the guarantee works</a>
        </div>
        <figure className="promise__photo">
          <img className="promise__clean" src="https://images.unsplash.com/photo-1666585958641-4f70887372a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGJyaWdodCUyMGNsZWFuJTIwbGl2aW5nJTIwcm9vbXxlbnwxfDB8fHwxNzkxNDQzOTg4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60" alt="A clean, bright living room with a grey sofa, a round coffee table and a plant" width="1200" height="1320" loading="lazy" />
          {" "}
          <img className="promise__fog" data-band="1" src="https://images.unsplash.com/photo-1666585958641-4f70887372a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGJyaWdodCUyMGNsZWFuJTIwbGl2aW5nJTIwcm9vbXxlbnwxfDB8fHwxNzkxNDQzOTg4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60" alt="" width="1200" height="1320" loading="lazy" />
          {" "}
          <img className="promise__fog" data-band="2" src="https://images.unsplash.com/photo-1666585958641-4f70887372a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGJyaWdodCUyMGNsZWFuJTIwbGl2aW5nJTIwcm9vbXxlbnwxfDB8fHwxNzkxNDQzOTg4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60" alt="" width="1200" height="1320" loading="lazy" />
          {" "}
          <img className="promise__fog" data-band="3" src="https://images.unsplash.com/photo-1666585958641-4f70887372a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGJyaWdodCUyMGNsZWFuJTIwbGl2aW5nJTIwcm9vbXxlbnwxfDB8fHwxNzkxNDQzOTg4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60" alt="" width="1200" height="1320" loading="lazy" />
          {" "}
          <span className="promise__blade" aria-hidden="true" />
        </figure>
      </div>
    </section>
  );
}
