/** questions: six questions and answers in native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="questions">
      <div className="faq__grid">
        <div className="faq__head">
          <h2 className="faq__title m-text-3">Questions</h2>
          <p className="faq__note m-text-4" data-8b-motion="write" data-8b-enter="92%">or ask us at the hut</p>
        </div>
        <div className="faq__list" data-8b-items="">
          <details className="faq__item">
            <summary className="faq__q m-text-6">Do I need to book?<span className="faq__plus" aria-hidden="true" /></summary>
            <p className="faq__a m-text">Only for weekend mornings and the evening events. On weekdays you can turn up whenever the gate is open.</p>
            <span className="faq__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          </details>
          <details className="faq__item">
            <summary className="faq__q m-text-6">Can we eat as we pick?<span className="faq__plus" aria-hidden="true" /></summary>
            <p className="faq__a m-text">A few, yes; that's half the point. We only ask that nobody fills up before the scales.</p>
            <span className="faq__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          </details>
          <details className="faq__item">
            <summary className="faq__q m-text-6">Can I bring my dog?<span className="faq__plus" aria-hidden="true" /></summary>
            <p className="faq__a m-text">Dogs on short leads are welcome in the orchards and the barn field. The strawberry field stays dog-free.</p>
            <span className="faq__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          </details>
          <details className="faq__item">
            <summary className="faq__q m-text-6">What should we wear?<span className="faq__plus" aria-hidden="true" /></summary>
            <p className="faq__a m-text">Shoes you don't mind getting muddy, a hat, and long sleeves for the raspberry canes.</p>
            <span className="faq__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          </details>
          <details className="faq__item">
            <summary className="faq__q m-text-6">What happens if it rains?<span className="faq__plus" aria-hidden="true" /></summary>
            <p className="faq__a m-text">Light rain doesn't stop picking. In heavy rain we close the low field and say so on Instagram by 8am.</p>
            <span className="faq__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          </details>
          <details className="faq__item">
            <summary className="faq__q m-text-6">Do you take school groups?<span className="faq__plus" aria-hidden="true" /></summary>
            <p className="faq__a m-text">Yes, on weekday mornings from June to October. Write to us for a group slot and a short walk round the farm.</p>
            <span className="faq__line" data-8b-motion="rule" data-8b-enter="92%" aria-hidden="true" />
          </details>
        </div>
      </div>
    </section>
  );
}
