/** faq: four questions as native details elements under a heading and a handwritten note */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <svg className="fq__blobs" viewBox="0 0 1440 900" preserveAspectRatio="none" aria-hidden="true">
        <path d="M-60 120C120 60 260 160 240 320 220 480 60 520 120 700 160 820 60 900-60 900ZM1500 300C1320 260 1180 360 1220 500 1260 640 1400 640 1380 800 1370 880 1440 920 1500 920Z" />
      </svg>
      {" "}
      <h2 className="m-text-2" data-8b-motion="pop" data-8b-split="chars">Fair questions</h2>
      <p className="m-text-4 fq__note" data-8b-motion="scribble">Asked at the counter at least once a day.</p>
      <div className="fq__list" data-8b-items=":scope > details">
        <details className="fq__item">
          <summary>
            <span className="m-text-3 fq__q">When do I need to pre-order a box?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">By 8&nbsp;pm the night before. Orders after that go into the next morning’s bake, and we’ll tell you which day.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-3 fq__q">Can I mix the six?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Any six from this month’s list, up to two of the same bake. Breads count as one item each.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-3 fq__q">Do you deliver?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Within three miles of the shop, between 7 and 10&nbsp;am, free on boxes, cakes and platters.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-3 fq__q">What about allergies?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text">Every month has a vegan bake and a gluten-free one. We bake with nuts and wheat every day, so we can’t promise a free-from kitchen.</p>
        </details>
      </div>
      {" "}
      <a className="m-link fq__more" href="#visit">Still wondering? Ask the bakers</a>
    </section>
  );
}
