'use client';

import { Fragment, useRef, useState } from 'react';

const PASSES = [
  {
    id: 'day',
    label: 'Day ticket',
    lead: 'Every slide from open to close, for one day.',
    amount: '£24',
    per: 'per person',
    note: 'Under-12s £18 · family of four £78',
    items: ['All twenty-two slides and the wave pool', 'A locker for the day', 'Lazy river, hot pool and the beach', 'Out and back in until 16:00']
  },
  {
    id: 'season',
    label: 'Season band',
    lead: 'Every slide, every day, March to October.',
    amount: '£89',
    per: 'per season',
    note: 'Under-12s £64 · or £12 a month',
    items: ['The tower to yourself before the gates open', 'Your own locker every visit', 'A friend free on Tuesdays in term time', 'Pause for up to eight weeks']
  }
];

/** The Day ticket / Season band tab switch and its two panels. */
export default function PassTabs() {
  const [active, setActive] = useState('day');
  // The original sets tabindex only after the first selection.
  const [touched, setTouched] = useState(false);
  const choose = (id: string) => { setActive(id); setTouched(true); };
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <>
      <div className="passes__switch" role="tablist" aria-label="Ticket type">
        {PASSES.map((pass, index) => (
          <Fragment key={pass.id}>
            {index > 0 && " "}
            <button
              className="passes__tab" type="button" role="tab" id={`pass-tab-${pass.id}`} aria-controls={`pass-${pass.id}`}
              aria-selected={active === pass.id} tabIndex={pass.id === 'day' && !touched ? undefined : active === pass.id ? 0 : -1}
              ref={el => { refs.current[index] = el; }}
              onClick={() => choose(pass.id)}
              onKeyDown={event => {
                if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
                event.preventDefault();
                const next = (index + (event.key === 'ArrowRight' ? 1 : PASSES.length - 1)) % PASSES.length;
                const target = PASSES[next];
                if (!target) return;
                choose(target.id);
                refs.current[next]?.focus();
              }}
            >{pass.label}</button>
          </Fragment>
        ))}
      </div>
      <div className="passes__panels">
        {PASSES.map(pass => (
          <div className="passes__panel" id={`pass-${pass.id}`} role="tabpanel" aria-labelledby={`pass-tab-${pass.id}`} hidden={active !== pass.id} key={pass.id}>
            <div className="passes__offer">
              <p className="m-text-6">{pass.lead}</p>
              <p className="passes__price">
                <span className="passes__amount">{pass.amount}</span>
                <span className="m-text-5">{pass.per}</span>
              </p>
              <p className="m-text passes__note">{pass.note}</p>
            </div>
            <ul className="passes__list m-text" data-8b-items=":scope > li">
              {pass.items.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}
