import type { CSSProperties } from 'react';

/** faq: six questions as native details elements beside a sticky heading with a phone link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq__side">
        <h2 className="m-text-3 fq__title" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>Questions before you book.</h2>
        <p className="m-text">Something else on your mind? Call <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>. The person who answers is an audiologist.</p>
      </div>
      <div className="fq__list" data-8b-items="" data-8b-motion="cascade">
        <details className="fq__item">
          <summary>
            <span className="m-text-7">Is the hearing test really free?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__answer">Yes. The full hour, the look inside your ears and the printed results cost nothing, whether or not you buy anything from us.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-7">Do I need a referral from my GP?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__answer">No. Book with us directly. If we find anything that needs medical attention, we write to your GP the same week.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-7">Can you remove ear wax?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__answer">Yes, by microsuction, usually in the same appointment. It costs £60 for both ears and is sometimes all that was needed.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-7">Which hearing aid makes do you fit?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__answer">All the major manufacturers. None of them owns us, so we recommend the aid that suits your ears and your week, not our stock.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-7">What if the aids do not suit me?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__answer">You have sixty days to try them at home. If they are not right, bring them back and we refund you in full.</p>
        </details>
        <details className="fq__item">
          <summary>
            <span className="m-text-7">Do you visit people at home?</span>
            <span className="fq__icon" aria-hidden="true" />
          </summary>
          <p className="m-text fq__answer">Yes, across Edinburgh and the Lothians, for tests, fittings and aftercare, and in care homes too. There is no extra charge.</p>
        </details>
      </div>
    </section>
  );
}
