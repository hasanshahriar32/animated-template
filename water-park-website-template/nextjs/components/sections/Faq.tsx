/** faq: six questions in native details elements beside a lifeguard photo and a Still unsure? block with the desk number */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="wrap">
        <div className="faq__head">
          <h2 className="m-text-3" data-8b-motion="surface" data-8b-enter="90%">Before you jump</h2>
          <p className="m-text faq__text" data-8b-motion="surface" data-8b-enter="90%">The questions the front desk hears most, answered once and properly.</p>
        </div>
        <div className="faq__body">
          <div className="faq__list" data-8b-items=":scope > details">
            <details className="faq__item">
              <summary>
                <span className="m-text-7">How tall do I need to be for the big slides?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">The Kraken and Corkscrew need 1.3 metres, most other tower slides 1.2. There is a measuring post at the bottom of every staircase, and staff at the top check again.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-7">Can we bring our own food?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">Yes. Picnics are welcome on the terrace and in the family area; please leave glass at home. The café does hot food and coffee from 10:00.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-7">Do children need an adult in the water?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">Under-eights need one adult in the water for every two children. Under-twelves can swim on their own as long as an adult is in the building.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-7">Can I pause my season band?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">Yes. Injury, illness, exams or a new baby: email the desk and we freeze it for up to eight weeks a season.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-7">How warm is the water?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">The lagoon and the slide pools sit at 30 °C, the hot pool at 34 °C. The roof opens on warm days and closes when it rains.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-7">Is the park step-free?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">From the car park to the poolside, yes, with a pool hoist, a changing places room and free entry for carers.</p>
            </details>
          </div>
          <aside className="faq__aside" data-8b-motion="surface" data-8b-enter="90%">
            <figure className="faq__photo" data-8b-motion="settle">
              <img src="https://images.unsplash.com/photo-1563131934-4e62c674f28e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGlmZWd1YXJkfGVufDF8MXx8fDE3OTE0NzE1NjJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="A lifeguard on a tall chair under a red and white umbrella watching a busy outdoor pool" width="1600" height="2395" loading="lazy" />
            </figure>
            <p className="m-text-4">Still unsure?</p>
            <p className="m-text">The desk picks up from 9:00 every day.</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
          </aside>
        </div>
      </div>
    </section>
  );
}
