'use client';

import { Fragment, useRef, useState } from 'react';

const U = 'https://images.unsplash.com/';
const JOBS = [
  {
    id: 'posters', label: 'Posters', quote: 'Quote posters',
    img: U + 'photo-1754681920848-d20733e4ef23?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZseWVyc3xlbnwxfDB8fHwxNzkxNTY3NjYxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60',
    alt: 'A row of bright printed posters pinned along a board',
    specs: [['Sizes', 'A3 to A0'], ['Paper', '170 gsm silk or 135 gsm matt'], ['Ready', 'Same day, files by 2 pm'], ['From', '£4 an A3']],
    note: 'One printed proof on the real stock, free on runs of twenty or more.'
  },
  {
    id: 'flyers', label: 'Flyers', quote: 'Quote flyers',
    img: U + 'photo-1712736051179-1d77e1180eef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cHJpbnRlZCUyMHBvc3RlcnN8ZW58MXwwfHx8MTc5MTU2NzcyNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: 'Pink and blue printed flyers fanned out on a table',
    specs: [['Sizes', 'A6, A5 and DL'], ['Paper', '130 to 350 gsm, silk or uncoated'], ['Ready', 'Next morning'], ['From', '£28 for 250 A6']],
    note: 'Double-sided at no extra charge on runs of 500 or more.'
  },
  {
    id: 'zines', label: 'Zines', quote: 'Quote zines',
    img: U + 'photo-1694022861804-840f61d1c452?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8emluZXxlbnwxfDB8fHwxNzkxNTY3NjYwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: 'Hands holding a small photo zine open on a wooden table',
    specs: [['Sizes', 'A5 and A6'], ['Paper', '100 gsm pages, 250 gsm cover'], ['Ready', 'In two working days'], ['From', '£1.90 a copy, 20 pages']],
    note: 'Stapled, folded or wire-bound; we check the page order with you first.'
  },
  {
    id: 'cards', label: 'Cards', quote: 'Quote cards',
    img: U + 'photo-1694476114840-e84670cabafb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGJ1c2luZXNzJTIwY2FyZHN8ZW58MXwwfHx8MTc5MTU2NzY2MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60',
    alt: 'A hand holds up a bright yellow card against a green garden',
    specs: [['Sizes', '85 × 55 mm and A6'], ['Paper', '400 gsm uncoated or colour board'], ['Ready', 'Next working day'], ['From', '£22 for 100']],
    note: 'Rounded corners and a second colour of board on request.'
  }
];

/** opening: the job tabs that swap a photo and a spec list */
export default function OpeningJob() {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => { setActive(i); setTouched(true); };

  return (
    <div className="op-job">
      <div className="op-tabs" role="tablist" aria-label="What are you printing?" data-8b-items=":scope > .op-tab:not(.op-tab--label)">
        <div className="op-tab op-tab--label m-text-6">
          <i className="op-tab__ink" />
          <span>Jobs</span>
        </div>
        {JOBS.map((job, i) => (
          <Fragment key={job.id}>
            {" "}
            <button
              className="op-tab m-text-6" type="button" role="tab" id={`tab-${job.id}`} aria-controls={`job-${job.id}`}
              aria-selected={i === active} tabIndex={i === active ? (touched ? 0 : undefined) : -1} data-img={job.id}
              ref={el => { tabs.current[i] = el; }}
              onClick={() => select(i)}
              onKeyDown={event => {
                const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
                if (!step) return;
                event.preventDefault();
                const n = (i + step + JOBS.length) % JOBS.length;
                select(n);
                tabs.current[n]?.focus();
              }}
            >
              <i className="op-tab__ink" />
              <span>{job.label}</span>
            </button>
          </Fragment>
        ))}
      </div>
      <div className="op-proof">
        <div className="op-proof__clip">
          {JOBS.map((job, i) => (
            <Fragment key={job.id}>
              {i > 0 ? " " : null}
              {i === 0 ? (
                <img fetchPriority="high" data-img={job.id} hidden={i !== active || undefined} src={job.img} alt={job.alt} width="1600" height="1067" />
              ) : (
                <img data-img={job.id} hidden={i !== active} loading="lazy" src={job.img} alt={job.alt} width="1600" height="1067" />
              )}
            </Fragment>
          ))}
        </div>
        {" "}
        <i className="op-proof__paper" aria-hidden="true" />
        {" "}
        <i className="op-proof__ink op-proof__ink--1" aria-hidden="true" />
        {" "}
        <i className="op-proof__ink op-proof__ink--2" aria-hidden="true" />
        {" "}
        <i className="op-proof__ink op-proof__ink--3" aria-hidden="true" />
      </div>
      {JOBS.map((job, i) => (
        <div className="op-panel" role="tabpanel" id={`job-${job.id}`} aria-labelledby={`tab-${job.id}`} hidden={i !== active} key={job.id}>
          <dl className="op-specs">
            {job.specs.map(([term, value]) => (
              <div key={term}>
                <dt className="m-text-4">{term}</dt>
                <dd className="m-text">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="op-panel__note">
            <p className="m-text">{job.note}</p>
            <a className="m-btn-2" href="#contact">{job.quote}</a>
          </div>
        </div>
      ))}
    </div>
  );
}
