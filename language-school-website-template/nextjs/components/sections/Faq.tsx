/** faq: five questions and answers as native <details> rows beside a heading with three popping shapes */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="wrap fq-grid">
        <div className="fq-head" data-8b-motion="rise" data-8b-enter="90%">
          <h2 className="m-text-3" id="faq-title">Questions people ask before the first class</h2>
          <p className="m-text-7">Anything else, ask us at the front desk or on the phone.</p>
          <div className="fq-shapes" aria-hidden="true">
            <span className="m-shape" data-8b-motion="pop" data-8b-enter="92%" />
            <span className="m-shape-2" data-8b-motion="pop" data-8b-enter="92%" />
            <span className="m-shape-4" data-8b-motion="pop" data-8b-enter="92%" />
          </div>
        </div>
        <div className="fq-list" data-8b-items=":scope > .fq-item">
          <details className="fq-item">
            <summary>
              <span className="m-text-6">I have never learned a language. Where do I start?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text">At a free class. You sit in on a beginners’ group, the teacher hears you say a few things, and we suggest a level and an evening that suits you.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-6">What if I miss a class?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text">Every class streams, so you can join from home, or come to another group at the same level that week.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-6">How big are the groups?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text">Never more than six people. Small enough that everyone talks in every class, big enough to have someone to argue with.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-6">Who are the teachers?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text">People who grew up speaking the language and trained with us to teach it. Most have lived in Leeds for years and teach the language as it is spoken now.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-6">Do you teach teams at work?</span>
              <span className="fq-plus" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes. We run courses for teams in your office or ours, built around the conversations your people actually have.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
