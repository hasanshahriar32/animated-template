/** faq: six questions and answers as native details elements beside a heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="wrap faq__grid">
        <div className="faq__head">
          <h2 className="m-text-3">Questions people ask first.</h2>
          <p className="m-text-4">Anything else, message us in the app or call. A person answers.</p>
        </div>
        <div className="faq__list" data-8b-items="" data-8b-motion="rise">
          <details className="faq__item">
            <summary className="m-text-5"><span className="faq__plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>Do I need to be home?</summary>
            <p className="faq__answer m-text">No. Most people aren't. Leave a key in a lock box or with a neighbour, and follow the visit in the app. We photograph every room before we leave.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5"><span className="faq__plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>Will it really be the same crew?</summary>
            <p className="faq__answer m-text">Yes. Your crew is set at the first visit. If someone is ill or on holiday, you are told the day before and can choose to move the visit instead.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5"><span className="faq__plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>How does the re-clean guarantee work?</summary>
            <p className="faq__answer m-text">Within 48 hours, tap the room in the app and tell us what's wrong. The same crew comes back, usually the next day, and cleans that room again at no charge.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5"><span className="faq__plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>Are your products safe for kids and pets?</summary>
            <p className="faq__answer m-text">Our sprays are plant-based and we rinse food surfaces. If you have a reason to avoid anything specific, add it to your home notes and the crew sees it before every visit.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5"><span className="faq__plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>Which areas do you cover?</summary>
            <p className="faq__answer m-text">Portland inside the 205, plus Beaverton, Lake Oswego and Milwaukie. Elsewhere nearby, <a className="m-link" href="#contact">send us your postcode</a> and we'll tell you honestly.</p>
          </details>
          <details className="faq__item">
            <summary className="m-text-5"><span className="faq__plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" /></svg></span>How do I pause or cancel?</summary>
            <p className="faq__answer m-text">In the app, up to 24 hours before a visit, with no fee. There is no contract to end; you simply stop booking.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
