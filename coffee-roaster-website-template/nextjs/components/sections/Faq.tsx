/** faq: five questions and answers (native details) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" className="faq">
      <div className="faq__head">
        <h2 className="lockup lockup--left" data-8b-motion="lockup" data-8b-items=":scope > *">
          <span className="m-text-3">Asked at</span>
          <span className="m-text-2">The counter</span>
          <span className="m-text-3">Five things people ask</span>
        </h2>
      </div>
      <div className="faq__list" data-8b-items=":scope > details">
        <details className="faq__item" data-8b-motion="rule">
          <summary className="m-text-6">Can you grind for my brewer?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">Yes — tell us what you brew with, from espresso to cafetière, and we grind on the spot. Whole beans keep longer, so we will always offer that first.</p>
        </details>
        <details className="faq__item" data-8b-motion="rule">
          <summary className="m-text-6">How long do the beans keep?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">They are at their best from a few days to five weeks after the roast date on the bag. Keep them sealed, cool and out of the fridge.</p>
        </details>
        <details className="faq__item" data-8b-motion="rule">
          <summary className="m-text-6">Do you post beans?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">Orders placed by Wednesday night go out on Friday with the new roast. UK postage is free over two bags.</p>
        </details>
        <details className="faq__item" data-8b-motion="rule">
          <summary className="m-text-6">Can I have a regular delivery?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">Every two or four weeks, whichever coffee you like or the roaster's pick. Pause or stop it from the email we send before each roast.</p>
        </details>
        <details className="faq__item" data-8b-motion="rule">
          <summary className="m-text-6">Do you supply cafés and offices?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">We roast for a few cafés and offices in Sheffield, delivered by bike in returnable tins. Ask at the counter or send us an email.</p>
        </details>
      </div>
    </section>
  );
}
