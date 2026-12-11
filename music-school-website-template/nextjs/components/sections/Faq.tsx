/** faq: five questions as native details rows in outlined pills beside a sticky heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <div className="faq__intro">
          <h2 id="faq-title" className="m-text-5" data-8b-motion="rise" data-8b-split="lines">Questions before the first lesson</h2>
          <p className="m-text">Something else on your mind? Write to us and a mentor answers, usually the same day.</p>
          <p>
            <a className="m-link m-text-6" href="#contact">Ask a mentor</a>
          </p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details>
            <summary>What do I need for an online lesson?<span className="m-diamond" aria-hidden="true" /></summary>
            <p className="m-text">Your instrument, a laptop or tablet with a camera, and headphones. We send a five-minute setup guide that makes the sound clear enough for both of you to play together.</p>
          </details>
          <details>
            <summary>How young can a student start?<span className="m-diamond" aria-hidden="true" /></summary>
            <p className="m-text">Piano from six, guitar and drums from eight, voice from ten. Younger children are welcome in a trial lesson with a parent beside them.</p>
          </details>
          <details>
            <summary>Can I switch mentors?<span className="m-diamond" aria-hidden="true" /></summary>
            <p className="m-text">Yes, at any time and without a reason. Your notes and recordings move to the new mentor so nothing starts again from zero.</p>
          </details>
          <details>
            <summary>How does the free lesson work?<span className="m-diamond" aria-hidden="true" /></summary>
            <p className="m-text">You pick a time, we match you with a mentor, and you spend thirty minutes playing and talking about goals. No card is needed to book it.</p>
          </details>
          <details>
            <summary>Can I pause my plan?<span className="m-diamond" aria-hidden="true" /></summary>
            <p className="m-text">Pause for up to two months a year from your account. Lessons you have already paid for wait for you.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
