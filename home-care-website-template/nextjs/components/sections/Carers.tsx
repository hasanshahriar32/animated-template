import type { CSSProperties } from 'react';

/** carers: photo of a carer with an older woman, three pledges about how carers are treated, a quote and a Work with us button */
export default function Carers() {
  return (
    <section id="carers" data-8b-section="carers">
      <div className="carers-grid wrap">
        <div className="carers-photo m-frame" data-8b-motion="settle">
          <img src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b2xkZXIlMjB3b21hbiUyMHdpdGglMjBjYXJlciUyMGF0JTIwaG9tZXxlbnwxfDB8fHwxNzkxNDcxMTkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=820&q=60" alt="A carer laughing with an older woman in her sitting room" width="1600" height="1131" loading="lazy" />
        </div>
        <div className="carers-text">
          <h2 className="m-text-3" data-8b-motion="hush" style={{ '--hush-color-1-from': "35", '--hush-color-2-from': "35", '--hush-color-3-from': "35", '--hush-color-1-to': "104", '--hush-color-2-to': "104", '--hush-color-3-to': "104" } as CSSProperties}>Carers who stay. <span className="m-hush">Because we look after them, too.</span></h2>
          <ul className="carers-pledges" data-8b-items="" data-8b-motion="rise" data-8b-enter="86%">
            <li>
              <svg className="dots" viewBox="0 0 10 14" aria-hidden="true">
                <circle cx="2" cy="2" r="1.6" />
                <circle cx="8" cy="2" r="1.6" />
                <circle cx="2" cy="7" r="1.6" />
                <circle cx="8" cy="7" r="1.6" />
                <circle cx="2" cy="12" r="1.6" />
                <circle cx="8" cy="12" r="1.6" />
              </svg>
              <p>Salaried, with guaranteed hours. Nobody is on a zero-hours contract.</p>
            </li>
            <li>
              <svg className="dots" viewBox="0 0 10 14" aria-hidden="true">
                <circle cx="2" cy="2" r="1.6" />
                <circle cx="8" cy="2" r="1.6" />
                <circle cx="2" cy="7" r="1.6" />
                <circle cx="8" cy="7" r="1.6" />
                <circle cx="2" cy="12" r="1.6" />
                <circle cx="8" cy="12" r="1.6" />
              </svg>
              <p>Paid for the time between visits, and never more than a short walk apart.</p>
            </li>
            <li>
              <svg className="dots" viewBox="0 0 10 14" aria-hidden="true">
                <circle cx="2" cy="2" r="1.6" />
                <circle cx="8" cy="2" r="1.6" />
                <circle cx="2" cy="7" r="1.6" />
                <circle cx="8" cy="7" r="1.6" />
                <circle cx="2" cy="12" r="1.6" />
                <circle cx="8" cy="12" r="1.6" />
              </svg>
              <p>Four weeks of training, with someone beside them, before a first visit alone.</p>
            </li>
          </ul>
          <blockquote>
            <p className="m-text-6">“I know which mug Margaret likes. You only learn that by coming back.”</p>
            {" "}
            <cite className="m-text-4">Aileen, carer since 2017</cite>
          </blockquote>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Work with us</span>
            <svg className="m-btn__dots" viewBox="0 0 10 14" aria-hidden="true">
              <circle cx="2" cy="2" r="1.6" />
              <circle cx="8" cy="2" r="1.6" />
              <circle cx="2" cy="7" r="1.6" />
              <circle cx="8" cy="7" r="1.6" />
              <circle cx="2" cy="12" r="1.6" />
              <circle cx="8" cy="12" r="1.6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
