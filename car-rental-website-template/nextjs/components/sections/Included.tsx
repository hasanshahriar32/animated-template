/** included: one tall photo beside six things included in every rental (demo: insurance, vignettes, second driver, night line, charging, child seats) */
export default function Included() {
  return (
    <section id="included" data-8b-section="included" aria-labelledby="included-title">
      <figure className="included__photo" data-8b-motion="beam">
        <img src="https://images.unsplash.com/photo-1684872961971-8084ea207ff8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FyJTIwc2VhdCUyMGxlYXRoZXIlMjBzdGl0Y2hpbmd8ZW58MXwwfHx8MTc5MTQ2MjcxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=880&amp;q=60" alt="A tan leather seat in a dark cabin, lit through the sunroof" width="1600" height="1065" loading="lazy" />
      </figure>
      <div className="included__body">
        <h2 className="m-text-4" id="included-title" data-8b-motion="light" data-8b-split="words">Already in the car when it arrives</h2>
        <dl className="included__list" data-8b-items="">
          <div className="included__row">
            <span className="included__rule" data-8b-motion="trail" aria-hidden="true" />
            <dt className="m-text-6">Insurance</dt>
            <dd className="m-text-7">Fully comprehensive, with a zero-excess option when you book.</dd>
          </div>
          <div className="included__row">
            <span className="included__rule" data-8b-motion="trail" aria-hidden="true" />
            <dt className="m-text-6">Vignettes and tolls</dt>
            <dd className="m-text-7">The Swiss motorway vignette on the glass and a French toll badge in the console.</dd>
          </div>
          <div className="included__row">
            <span className="included__rule" data-8b-motion="trail" aria-hidden="true" />
            <dt className="m-text-6">A second driver</dt>
            <dd className="m-text-7">Named when you book, at no extra charge.</dd>
          </div>
          <div className="included__row">
            <span className="included__rule" data-8b-motion="trail" aria-hidden="true" />
            <dt className="m-text-6">A night line</dt>
            <dd className="m-text-7">A person who knows the car answers, whatever the hour.</dd>
          </div>
          <div className="included__row">
            <span className="included__rule" data-8b-motion="trail" aria-hidden="true" />
            <dt className="m-text-6">Charging</dt>
            <dd className="m-text-7">Electric cars arrive charged, with a card for every network on the way.</dd>
          </div>
          <div className="included__row">
            <span className="included__rule" data-8b-motion="trail" aria-hidden="true" />
            <dt className="m-text-6">Child seats</dt>
            <dd className="m-text-7">Fitted before delivery, sized to the ages you give us.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
