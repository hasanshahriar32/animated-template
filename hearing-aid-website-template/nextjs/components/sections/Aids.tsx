import type { CSSProperties } from 'react';

/** aids: sticky heading with a pair or one-ear price switch and a list of what is included, beside three hearing aid levels with photos and prices */
export default function Aids() {
  return (
    <section id="aids" data-8b-section="aids">
      <div className="ai__side">
        <h2 className="m-text-3 ai__title" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>Hearing aids at one honest price.</h2>
        <p className="m-text-4 ai__lead">We fit every major make. The price covers the aids and four years of care, so you never pay for an appointment again.</p>
        <div className="ai__switch" role="radiogroup" aria-label="Show prices for">
          <span className="m-text-5 ai__switch-label" aria-hidden="true">Prices for</span>
          {" "}
          <label className="m-btn-3">
            <input className="sr-only" type="radio" name="ai-mode" defaultValue="pair" defaultChecked />
            <span className="m-btn__label">A pair</span>
            <span className="m-btn__dot" aria-hidden="true" />
          </label>
          {" "}
          <label className="m-btn-3">
            <input className="sr-only" type="radio" name="ai-mode" defaultValue="one" />
            <span className="m-btn__label">One ear</span>
            <span className="m-btn__dot" aria-hidden="true" />
          </label>
        </div>
        <h3 className="m-text-5 ai__included-title">Included every time</h3>
        <ul className="ai__included" data-8b-items="" data-8b-motion="cascade">
          <li>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m2.5 8.5 3.5 3.5 7.5-8" />
            </svg>
            <span className="m-text">The full test and a printed map of your hearing</span>
          </li>
          <li>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m2.5 8.5 3.5 3.5 7.5-8" />
            </svg>
            <span className="m-text">Fitting checked with real-ear measurement</span>
          </li>
          <li>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m2.5 8.5 3.5 3.5 7.5-8" />
            </svg>
            <span className="m-text">Sixty days to try them at home</span>
          </li>
          <li>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m2.5 8.5 3.5 3.5 7.5-8" />
            </svg>
            <span className="m-text">Four years of check-ups, cleaning and fine-tuning</span>
          </li>
          <li>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m2.5 8.5 3.5 3.5 7.5-8" />
            </svg>
            <span className="m-text">Loss and damage cover for the first year</span>
          </li>
          <li>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="m2.5 8.5 3.5 3.5 7.5-8" />
            </svg>
            <span className="m-text">A charger, or a year of batteries</span>
          </li>
        </ul>
      </div>
      <ol className="ai__levels" data-8b-items="">
        <li className="ai__level">
          <div className="m-frame ai__photo" data-8b-motion="open">
            <img src="https://images.unsplash.com/photo-1692160756320-c1ad81bc1598?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8aGVhcmluZyUyMGFpZCUyMGVhcnxlbnwxfDF8fHwxNzkxNDY3MjI3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A hearing aid matched to the colour of an older man's white hair" width="1600" height="2290" loading="lazy" />
          </div>
          <div className="ai__info">
            <h3 className="m-text-7">Everyday</h3>
            <p className="m-text">For quiet homes, one-to-one conversation and the television at a sensible volume.</p>
          </div>
          <p className="ai__price">
            <span className="m-text-8 ai__amount ai__pair">£1,190</span>
            <span className="ai__one m-text-8 ai__amount">£650</span>
            <span className="m-text-5 ai__unit ai__pair">for a pair</span>
            <span className="ai__one m-text-5 ai__unit">for one ear</span>
          </p>
          {" "}
          <a className="m-link ai__try" href="#contact">Try Everyday for sixty days</a>
        </li>
        <li className="ai__level">
          <div className="m-frame ai__photo" data-8b-motion="open">
            <img src="https://images.unsplash.com/photo-1611186814639-70155fc4c930?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aGVhcmluZyUyMGFpZCUyMGVhcnxlbnwxfDF8fHwxNzkxNDY3MjI3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A small silver hearing aid behind a woman's ear, next to her hoop earring" width="1600" height="2400" loading="lazy" />
          </div>
          <div className="ai__info">
            <h3 className="m-text-7">Active</h3>
            <p className="m-text">For work, family meals and the odd busy café. Rechargeable, with an app on your phone.</p>
          </div>
          <p className="ai__price">
            <span className="m-text-8 ai__amount ai__pair">£1,890</span>
            <span className="ai__one m-text-8 ai__amount">£1,020</span>
            <span className="m-text-5 ai__unit ai__pair">for a pair</span>
            <span className="ai__one m-text-5 ai__unit">for one ear</span>
          </p>
          {" "}
          <a className="m-link ai__try" href="#contact">Try Active for sixty days</a>
        </li>
        <li className="ai__level">
          <div className="m-frame ai__photo" data-8b-motion="open">
            <img src="https://images.unsplash.com/photo-1709136632290-722ce59075d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aGVhcmluZyUyMGFpZCUyMGVhcnxlbnwxfDF8fHwxNzkxNDY3MjI3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A man in a dark jumper wearing a discreet hearing aid" width="1600" height="2301" loading="lazy" />
          </div>
          <div className="ai__info">
            <h3 className="m-text-7">Premium</h3>
            <p className="m-text">For restaurants, meetings and music: the finest noise handling and calls streamed straight to your ears.</p>
          </div>
          <p className="ai__price">
            <span className="m-text-8 ai__amount ai__pair">£2,690</span>
            <span className="ai__one m-text-8 ai__amount">£1,420</span>
            <span className="m-text-5 ai__unit ai__pair">for a pair</span>
            <span className="ai__one m-text-5 ai__unit">for one ear</span>
          </p>
          {" "}
          <a className="m-link ai__try" href="#contact">Try Premium for sixty days</a>
        </li>
      </ol>
    </section>
  );
}
