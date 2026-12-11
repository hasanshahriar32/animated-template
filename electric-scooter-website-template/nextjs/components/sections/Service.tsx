/** service: home servicing: heading, a workshop photo and three steps (Book a slot, We ride over, Done on the kerb) (animation: scene:service) */
export default function Service() {
  return (
    <section id="service" data-8b-section="service" aria-labelledby="sv-title">
      <div className="sv-stage">
        <div className="sv-head">
          <h2 className="m-text-3" id="sv-title">We come to you. Your Hush never sees a garage.</h2>
          <p className="m-text">Servicing happens where the moped lives: your street, your office car park or your drive.</p>
        </div>
        <div className="sv-photo">
          <img src="https://images.unsplash.com/photo-1636761358954-cebc0e5dfebb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bW90b3JjeWNsZSUyMG1lY2hhbmljJTIwd29ya3Nob3B8ZW58MXwwfHx8MTc5MTQ0NjE0M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60" alt="A mechanic's hands working on a motorbike with a spanner" width="1600" height="1067" loading="lazy" />
        </div>
        <ol className="sv-steps" data-8b-items=":scope > .sv-step" data-8b-fixed="3">
          <li className="sv-step">
            <span className="m-text-4 sv-step__no">1</span>
            <h3 className="m-text-5">Book a slot</h3>
            <p className="m-text-6">Pick a morning or an evening online. We text the day before.</p>
          </li>
          <li className="sv-step">
            <span className="m-text-4 sv-step__no">2</span>
            <h3 className="m-text-5">We ride over</h3>
            <p className="m-text-6">A Hush mechanic arrives on an H3 Courier with the tools in its box.</p>
          </li>
          <li className="sv-step">
            <span className="m-text-4 sv-step__no">3</span>
            <h3 className="m-text-5">Done on the kerb</h3>
            <p className="m-text-6">Forty-five minutes, a battery health report by email and no queue.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
