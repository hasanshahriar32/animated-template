/** week: four rows for the week with a pill and text, two of them with photos (demo: evening classes, Friday conversation clubs, Saturday market walk, online) */
export default function Week() {
  return (
    <section id="week" data-8b-section="week" aria-labelledby="week-title">
      <div className="wrap wk-grid">
        <div className="wk-head" data-8b-motion="rise" data-8b-enter="90%">
          <h2 className="m-text-3" id="week-title">A week at Saylo</h2>
          <p className="m-text">Classes are only half of it. The rest of the week is for using what you learned somewhere that is not a classroom.</p>
        </div>
        <ul className="wk-days" data-8b-items=":scope > .wk-day">
          <li className="wk-day">
            <span className="m-tag-2 wk-pill" data-8b-motion="pop" data-8b-enter="92%">Mon to Thu</span>
            {" "}
            <div className="wk-what">
              <h3 className="m-text-6">Evening classes</h3>
              <p className="m-text">At 18:30 and 20:00, ninety minutes each, two evenings a week for ten weeks.</p>
            </div>
          </li>
          <li className="wk-day">
            <span className="m-tag-2 wk-pill" data-8b-motion="pop" data-8b-enter="92%">Friday</span>
            {" "}
            <div className="wk-what">
              <h3 className="m-text-6">Conversation clubs</h3>
              <p className="m-text">One table per language at Café Lindo on Call Lane, from six. Teachers drop in; nobody corrects you unless you ask.</p>
            </div>
            <div className="wk-photo">
              <img src="https://images.unsplash.com/photo-1777464320942-4f080badb8c4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZnJpZW5kcyUyMHRhbGtpbmclMjBvdmVyJTIwY29mZmVlJTIwdGFibGV8ZW58MXwxfHx8MTc5MTQxMzkyNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Two women talking at a café counter" width="5591" height="7455" loading="lazy" />
            </div>
          </li>
          <li className="wk-day">
            <span className="m-tag-2 wk-pill" data-8b-motion="pop" data-8b-enter="92%">Saturday</span>
            {" "}
            <div className="wk-what">
              <h3 className="m-text-6">Market walk</h3>
              <p className="m-text">Ten till twelve at Kirkgate Market, shopping and haggling in the language you are learning.</p>
            </div>
            <div className="wk-photo">
              <img src="https://images.unsplash.com/photo-1760992004049-b45d85564e39?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGVvcGxlJTIwY2hhdHRpbmclMjBhdCUyMG1hcmtldCUyMHN0YWxsfGVufDF8MXx8fDE3OTE0MTM5MjV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Three people chatting at an outdoor market stall" width="1826" height="2739" loading="lazy" />
            </div>
          </li>
          <li className="wk-day">
            <span className="m-tag-2 wk-pill" data-8b-motion="pop" data-8b-enter="92%">Online</span>
            {" "}
            <div className="wk-what">
              <h3 className="m-text-6">Any evening, from home</h3>
              <p className="m-text">Every class streams, so a late shift or a sick child does not cost you the lesson.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
