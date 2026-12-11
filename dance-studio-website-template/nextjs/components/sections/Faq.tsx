/** faq: six questions and answers in native <details> elements beside a heading with a hand-drawn loop */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <div className="fq__grid">
          <div className="fq__side">
            <h2 id="faq-title" className="fq__title m-text-2">Asked before the <span className="fq__word">first class<svg className="fq__loop m-mark" data-8b-motion="loopDraw" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true" data-8b-enter="82%"><path pathLength="1" d="M30 22 C80 4 176 8 204 30 C224 48 200 76 132 82 C70 88 12 74 12 50 C12 28 66 12 124 14 C170 16 206 26 212 40" /></svg></span></h2>
            {" "}
            <span className="fq__plus m-plus" data-8b-motion="spinIn" aria-hidden="true" />
          </div>
          <div className="fq__list" data-8b-items=":scope > details" data-8b-motion="beatIn" data-8b-enter="86%">
            <details>
              <summary>
                <span className="m-text-5">I have never danced. Is that a problem?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text">That is exactly who the beginners' classes are for. About half of every class started with us in the last six months.</p>
            </details>
            <details>
              <summary>
                <span className="m-text-5">Do I need a partner?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text">No. In salsa, bachata and swing partners rotate every song, and the other styles are danced solo in a group.</p>
            </details>
            <details>
              <summary>
                <span className="m-text-5">What should I wear?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text">Clothes you can move in and clean trainers or socks. For heels, bring a pair with a strap or borrow one of ours.</p>
            </details>
            <details>
              <summary>
                <span className="m-text-5">How do I book?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text">Use the form below for your free class. After that, book any class ahead or pay at the desk if there is space.</p>
            </details>
            <details>
              <summary>
                <span className="m-text-5">Is there an age limit?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text">Classes are for adults over 18. Our oldest regular started swing at seventy-four.</p>
            </details>
            <details>
              <summary>
                <span className="m-text-5">Is the studio accessible?</span>
                <span className="fq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text">Both rooms are on the ground floor with step-free access, and there is an accessible toilet next to the changing rooms.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
