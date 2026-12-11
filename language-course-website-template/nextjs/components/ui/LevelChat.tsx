'use client';

import { Fragment, useState } from 'react';
import type { CSSProperties } from 'react';

const QUESTIONS = [
  { turn: '-8deg', ask: 'A stranger at the bus stop says hello in the language you want to learn. You…', replies: ['Smile and hope the bus comes', 'Say hello and ask how they are', 'Complain about the bus together'] },
  { turn: '8deg', ask: 'A waiter rattles off today’s specials. You…', replies: ['Point at the menu', 'Catch one dish and order it', 'Ask what they would order'] },
  { turn: '-8deg', ask: 'Someone tells a joke in that language. You…', replies: ['Laugh a second after everyone else', 'Get it, but can’t tell one back', 'Tell a better one'] }
];

const ANSWERS = [
  { from: 0, to: 2, text: 'Start at A1, the beginners’ group: Tuesdays at 6:30 pm.' },
  { from: 3, to: 4, text: 'Start at A2, the improvers: Thursdays at 6:30 pm.' },
  { from: 5, to: 6, text: 'Start at B2, the conversation group: Saturdays at 10 am.' }
];

// The original's line break and indent between the result's paragraphs (a text node the checks compare).
const GAP = '\n        ';

/** level: three questions with reply buttons; the sum of the pressed scores picks the group */
export default function LevelChat() {
  const [picked, setPicked] = useState<(number | null)[]>(QUESTIONS.map(() => null));
  const done = picked.every(p => p !== null);
  const score = picked.reduce<number>((sum, p) => sum + (p ?? 0), 0);

  return (
    <form data-8b-placeholder="form" className="le__chat" aria-label="Find your level">
      {QUESTIONS.map((q, qi) => (
        <fieldset className="le__q" key={qi}>
          <legend className="m-bubble le__ask" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': q.turn } as CSSProperties}>
            <span className="m-bubble__text">{q.ask}</span>
          </legend>
          {" "}
          <div className="le__replies">
            {q.replies.map((reply, ri) => (
              <Fragment key={ri}>
                {ri > 0 ? " " : null}
                <button className="m-btn-2 le__reply" type="button" aria-pressed={picked[qi] === ri ? 'true' : 'false'} data-score={ri} onClick={() => setPicked(p => p.map((v, i) => (i === qi ? ri : v)))}>
                  <span className="m-btn-2__label">{reply}</span>
                </button>
              </Fragment>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="le__result" aria-live="polite">
        <p className="m-text-2 le__wait" hidden={done}>Answer all three and we will suggest a group.</p>
        {ANSWERS.map(a => (
          <Fragment key={a.from}>
            {GAP}
            <p className="m-bubble-2 le__answer" data-from={a.from} data-to={a.to} hidden={!(done && score >= a.from && score <= a.to)}>
              <span className="m-bubble-2__text">{a.text}</span>
            </p>
          </Fragment>
        ))}
        {GAP}
        <a className="m-btn le__book" href="#contact">
          <span className="m-btn__label">Book that trial</span>
        </a>
      </div>
    </form>
  );
}
