/** faq: a held photo with a phone card beside six questions (native details) */
export default function Faq() {
  return (
    <section id="faq" className="faq" data-8b-section="faq">
      <div className="faq__side">
        <h2 className="m-text-3" data-8b-motion="lines" data-8b-split="lines">Before you come aboard</h2>
        <div className="faq__photo m-photo u-drift" data-8b-motion="drift">
          <img src="https://images.unsplash.com/photo-1777222524319-88fd14485430?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2VhbCUyMHJlc3RpbmclMjBvbiUyMHJvY2tzJTIwc2VhfGVufDF8MXx8fDE3OTE0NjI2Njh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Dark rocks running out into a calm sea at dusk" width="900" height="1125" loading="lazy" />
          {" "}
          <div className="faq__ask m-surface-2">
            <h3 className="m-text-4">Ask the kiosk</h3>
            <p className="m-text-7">Whoever is on the kiosk at Pier 3 picks up from half past eight until the last boat is in.</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441632000000">Call 01632 000 000<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7" /></svg></a>
          </div>
        </div>
      </div>
      <div className="faq__list">
        <details className="faq__item m-surface-2">
          <summary className="m-text-4">What should I bring?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">Something warm, even in August. We have blankets, but a hat and a windproof layer make the run to the light far nicer.</p>
        </details>
        <details className="faq__item m-surface-2">
          <summary className="m-text-4">Do you sail in bad weather?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">In light rain, yes: Kittiwake is covered. If the harbour master closes the bar or the swell is too big, we text you by eight in the morning and refund in full.</p>
        </details>
        <details className="faq__item m-surface-2">
          <summary className="m-text-4">Can I bring my dog?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">Dogs on leads are welcome on Marigold and Kittiwake. Hesper is too small for them, sorry.</p>
        </details>
        <details className="faq__item m-surface-2">
          <summary className="m-text-4">Is it all right for small children?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">Yes. There are lifejackets in every size on board, and under-fours sail free on a lap.</p>
        </details>
        <details className="faq__item m-surface-2">
          <summary className="m-text-4">Where exactly do we meet?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">At the kiosk on Pier 3, North Quay, ten minutes' walk from the station. Please be there a quarter of an hour before you sail.</p>
        </details>
        <details className="faq__item m-surface-2">
          <summary className="m-text-4">Can I change my booking?<span className="faq__plus" aria-hidden="true" /></summary>
          <p className="m-text">Up to a day before departure, free of charge, online or at the kiosk.</p>
        </details>
      </div>
    </section>
  );
}
