import type { CSSProperties } from 'react';

/** test: four numbered steps of the free test beside a sticky photo frame whose picture changes with each step (animation: scene:test) */
export default function Test() {
  return (
    <section id="test" data-8b-section="test">
      <div className="te__head">
        <h2 className="m-text-3 te__title" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>One free hour, four unhurried steps.</h2>
        <p className="m-text-4 te__lead" data-8b-motion="tune" style={{ '--tune-color-1-to': "79", '--tune-color-2-to': "85", '--tune-color-3-to': "96" } as CSSProperties}>Bring someone whose voice you know well. You leave with a printed map of your hearing and no obligation at all.</p>
      </div>
      <div className="te__body">
        <ol className="te__steps" data-8b-items="" data-8b-fixed="4">
          <li className="te__step" data-8b-motion="mark" data-8b-enter="64% toggle">
            <span className="m-text-5 te__when">Step 1 · 15 minutes</span>
            {" "}
            <h3 className="m-text-7">We talk first</h3>
            <p className="m-text">Where you struggle, whose voices you miss, what you would like back. Your audiologist takes notes, not orders.</p>
            {" "}
            <span className="te__end" data-8b-motion="mark" data-8b-enter="64% toggle" aria-hidden="true" />
          </li>
          <li className="te__step" data-8b-motion="mark" data-8b-enter="64% toggle">
            <span className="m-text-5 te__when">Step 2 · 10 minutes</span>
            {" "}
            <h3 className="m-text-7">A look inside the ear</h3>
            <p className="m-text">A gentle check with a lit scope, shown to you on screen. Sometimes wax is the whole story, and we can clear it the same day.</p>
            {" "}
            <span className="te__end" data-8b-motion="mark" data-8b-enter="64% toggle" aria-hidden="true" />
          </li>
          <li className="te__step" data-8b-motion="mark" data-8b-enter="64% toggle">
            <span className="m-text-5 te__when">Step 3 · 25 minutes</span>
            {" "}
            <h3 className="m-text-7">Listening in the booth</h3>
            <p className="m-text">Tones from low to high, words in quiet and in noise. You raise a hand when you hear something; that is all you have to do.</p>
            {" "}
            <span className="te__end" data-8b-motion="mark" data-8b-enter="64% toggle" aria-hidden="true" />
          </li>
          <li className="te__step" data-8b-motion="mark" data-8b-enter="64% toggle">
            <span className="m-text-5 te__when">Step 4 · 10 minutes</span>
            {" "}
            <h3 className="m-text-7">Your hearing, explained</h3>
            <p className="m-text">We walk you through the results in plain words. If aids would help, you can hear a pair in the room before deciding anything.</p>
            {" "}
            <span className="te__end" data-8b-motion="mark" data-8b-enter="64% toggle" aria-hidden="true" />
          </li>
        </ol>
        <div className="te__frame" data-8b-items="" data-8b-fixed="4">
          <div className="m-frame te__shot">
            <img src="https://images.unsplash.com/photo-1758691462858-f1286e5daf40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2xpbmljJTIwY29uc3VsdGF0aW9uJTIwcm9vbXxlbnwxfDB8fHwxNzkxNDY3MjQ2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="An audiologist talking with an older man across her desk at the start of an appointment" width="1600" height="900" loading="lazy" />
          </div>
          <div className="m-frame te__shot">
            <img src="https://images.unsplash.com/photo-1667581357884-383011327fd9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YXVkaW9sb2dpc3QlMjBoZWFyaW5nJTIwdGVzdHxlbnwxfDB8fHwxNzkxNDY3MjI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="An audiologist looking into a smiling patient's ear with a lit scope" width="1600" height="1200" loading="lazy" />
          </div>
          <div className="m-frame te__shot">
            <img src="https://images.unsplash.com/photo-1623376550339-24a8815405d0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YXVkaW9sb2dpc3QlMjBoZWFyaW5nJTIwdGVzdHxlbnwxfDB8fHwxNzkxNDY3MjI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="A woman in test headphones raising her hand as she hears a tone" width="1600" height="1073" loading="lazy" />
          </div>
          <div className="m-frame te__shot">
            <img src="https://images.unsplash.com/photo-1667581278300-a4035a2a5cd8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YXVkaW9sb2dpc3QlMjBoZWFyaW5nJTIwdGVzdHxlbnwxfDB8fHwxNzkxNDY3MjI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" alt="An audiologist fitting a hearing aid behind an older man's ear" width="1600" height="1200" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
