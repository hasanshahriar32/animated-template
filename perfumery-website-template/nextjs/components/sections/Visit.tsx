import type { CSSProperties } from 'react';
import VisitForm from '@/components/ui/VisitForm';

/** visit: a booking request form beside address, hours, phone and email, with a thread line */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <img className="vs-ground" src="https://images.unsplash.com/photo-1770457732642-505ffd11c062?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGNyZWFtJTIwc2lsayUyMGZhYnJpYyUyMGZvbGRzfGVufDF8MHx8fDE3OTE0NDAwMzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="900" alt="" loading="lazy" />
      {" "}
      <svg className="vs-thread" viewBox="0 0 1440 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-8b-motion="thread">
        <path pathLength="1" d="M-20 300 C 300 200, 600 380, 520 560 S 140 820, 600 880 S 1300 700, 1460 820" />
      </svg>
      {" "}
      <div className="vs-inner">
        <h2 className="vs-title m-text-2" id="visit-title" data-8b-motion="rise" data-8b-split="lines">Request a <span className="vs-title__b">Blind Session</span></h2>
        <VisitForm />
        <div className="vs-info">
          <p className="m-text-3" data-8b-motion="settle" data-8b-enter="90%">
            <span style={{ '--m-text-3-i': "0" } as CSSProperties}>Up the stair,</span>
            <span style={{ '--m-text-3-i': "1" } as CSSProperties}>first door,</span>
            <span style={{ '--m-text-3-i': "2" } as CSSProperties}>ring the bell /</span>
          </p>
          <dl className="m-text">
            <div>
              <dt className="m-text-4">Address</dt>
              <dd>
                <address>1 Example Street<br />Leith, Edinburgh EH1 0ZZ</address>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Hours</dt>
              <dd>Thursday to Saturday, 11:00–18:00, by appointment</dd>
            </div>
            <div>
              <dt className="m-text-4">Telephone</dt>
              <dd>
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">+44 131 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:bench@resincabinet.example">bench@resincabinet.example</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
