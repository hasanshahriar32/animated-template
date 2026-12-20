/** faq: heading Ask us with a phone line beside six questions as native details */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq__head">
        <h2 className="fq__title m-text-3" data-8b-motion="carry">Ask us</h2>
        <p className="m-text">Or call <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>, Monday to Saturday, 7 till 7.</p>
      </div>
      <div className="fq__list" data-8b-items="">
        <details className="fq__item">
          <summary className="m-text-5">How far ahead should I book?<span className="fq__mark" aria-hidden="true" /></summary>
          <p className="m-text">Four to six weeks for weekends and the end of the month. Midweek moves are often possible within a few days.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-5">Do you pack for me?<span className="fq__mark" aria-hidden="true" /></summary>
          <p className="m-text">If you like. Full packing takes one day before the move for most flats, and we bring the boxes, paper and wardrobe cartons.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-5">What about parking on my street?<span className="fq__mark" aria-hidden="true" /></summary>
          <p className="m-text">We apply to the council for a parking suspension outside both addresses and include the fee in your quote.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-5">Are my things insured?<span className="fq__mark" aria-hidden="true" /></summary>
          <p className="m-text">Yes: goods in transit and in storage are covered to £50,000 as standard, and more on request.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-5">Can you move just one thing?<span className="fq__mark" aria-hidden="true" /></summary>
          <p className="m-text">A piano, a sofa, a wardrobe up a spiral stair: single items are quoted from a photo, usually within the hour.</p>
        </details>
        <details className="fq__item">
          <summary className="m-text-5">What if the keys are late?<span className="fq__mark" aria-hidden="true" /></summary>
          <p className="m-text">We wait the first hour free and then by the half hour, or keep everything in storage overnight at no extra cost.</p>
        </details>
      </div>
    </section>
  );
}
