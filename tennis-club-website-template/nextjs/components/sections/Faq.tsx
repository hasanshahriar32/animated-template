import type { CSSProperties } from 'react';

/** faq: five questions and answers as native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="l-head">
        <h2 className="m-text-2" id="faq-title">Questions</h2>
        <p className="m-text">Anything else, ask at the bar or send us a note below.</p>
      </div>
      <div className="fq-list" data-8b-items="">
        <details className="fq-item" data-8b-motion="rally" style={{ '--rally-translate-x-from': "70px" } as CSSProperties} data-8b-enter="90%">
          <summary className="m-text-5">Can I play before I join?</summary>
          <p className="fq-answer m-text">Yes. Book a trial hit: an hour on court with a coach and a member, rackets and balls provided, and £15 off your first year if you join.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
        </details>
        <details className="fq-item" data-8b-motion="rally" style={{ '--rally-translate-x-from': "-70px" } as CSSProperties} data-8b-enter="90%">
          <summary className="m-text-5">Do I need clay court shoes?</summary>
          <p className="fq-answer m-text">Herringbone soles, please; running shoes tear the surface. The kiln house sells them and lends a few pairs to trial players.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
        </details>
        <details className="fq-item" data-8b-motion="rally" style={{ '--rally-translate-x-from': "70px" } as CSSProperties} data-8b-enter="90%">
          <summary className="m-text-5">How do I book a court?</summary>
          <p className="fq-answer m-text">Members book in the club app up to seven days ahead, fourteen in winter. Kiln Row keeps two walk-on courts free every evening.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
        </details>
        <details className="fq-item" data-8b-motion="rally" style={{ '--rally-translate-x-from': "-70px" } as CSSProperties} data-8b-enter="90%">
          <summary className="m-text-5">Is there a waiting list?</summary>
          <p className="fq-answer m-text">Only for Full adult places between May and July. Off-peak, Junior, Family and Winter places are open all year.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
        </details>
        <details className="fq-item" data-8b-motion="rally" style={{ '--rally-translate-x-from': "70px" } as CSSProperties} data-8b-enter="90%">
          <summary className="m-text-5">Can juniors join on their own?</summary>
          <p className="fq-answer m-text">Yes. A junior member needs a parent or guardian as a contact, not a parent membership.</p>
          <span className="fq-rule" aria-hidden="true" data-8b-motion="chalk" data-8b-enter="90%" />
        </details>
      </div>
    </section>
  );
}
