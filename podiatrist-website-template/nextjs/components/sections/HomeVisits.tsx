export default function HomeVisits() {
  return (
    <section id="home" className="cell" data-8b-section="home-visits" aria-labelledby="home-title">
      <div className="ho-text">
        <h2 className="m-text-2" id="home-title">We come to you</h2>
        <p className="m-text">After surgery, housebound, or caring for someone who is: we bring the full kit to homes and care homes within six miles of the clinic. Same podiatrists, same prices, plus £15 for the journey.</p>
        <ul className="ho-list m-text-4" data-8b-items=":scope > li">
          <li>Diabetic foot checks</li>
          <li>Nail care</li>
          <li>Corns and calluses</li>
          <li>Wound reviews</li>
        </ul>
        {" "}
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Arrange a home visit</span>
          <span className="m-btn__cap" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4 12 12 4M5 4h7v7" />
            </svg>
          </span>
        </a>
      </div>
      <div className="ho-visual">
        <span className="ho-ring" aria-hidden="true" />
        {" "}
        <span className="ho-ring" aria-hidden="true" />
        {" "}
        <span className="ho-ring" aria-hidden="true" />
        {" "}
        <figure className="ho-photo">
          <img src="https://images.unsplash.com/photo-1739932905525-e2cb4ff57b73?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZWxkZXJseSUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxNTcwMzM4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="An older woman in glasses and a pink blouse laughing at home" width="800" height="1200" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
