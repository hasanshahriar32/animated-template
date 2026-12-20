import type { CSSProperties } from 'react';

/** trial: one large statement "Live with it for thirty days at home." with round badges, and three terms cards */
export default function Trial() {
  return (
    <section id="trial" className="section" data-8b-section="trial" aria-labelledby="trial-title">
      <div className="wrap">
        <h2 className="m-text-2 tr-statement" id="trial-title">Live with it <span className="m-badge" data-8b-motion="roll" style={{ '--roll-delay': "0s" } as CSSProperties}><img loading="lazy" src="https://images.unsplash.com/photo-1762553871371-7320f6767667?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHR1cm50YWJsZSUyMGlzb2xhdGVkJTIwd2hpdGV8ZW58MXwwfHx8MTc5MTQ0NjA5OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=100&amp;q=60" alt="" width="200" height="200" /></span> for thirty days <span className="m-badge-2" data-8b-motion="roll" aria-hidden="true" style={{ '--roll-delay': "0.08s" } as CSSProperties}><svg viewBox="0 0 24 24"><path d="M6 12h12M12 6v12" /></svg></span> at home.</h2>
        <ul className="tr-terms" data-8b-items="">
          <li className="tr-term m-surface" data-8b-motion="slot" style={{ '--slot-delay': "0s" } as CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" />
            </svg>
            <h3 className="m-text-5">Return any system</h3>
            <p className="m-text">If you still notice the system after thirty days, it comes back. No questions about why.</p>
          </li>
          <li className="tr-term m-surface" data-8b-motion="slot" style={{ '--slot-delay': "0.08s" } as CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.1M17 19a2 2 0 1 0 0-.1" />
            </svg>
            <h3 className="m-text-5">We collect it</h3>
            <p className="m-text">We come back, disconnect everything and leave your room as we found it.</p>
          </li>
          <li className="tr-term m-surface" data-8b-motion="slot" style={{ '--slot-delay': "0.16s" } as CSSProperties}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12l4 4 10-10" />
            </svg>
            <h3 className="m-text-5">Full price back</h3>
            <p className="m-text">Refunded in full, or credited to another system you'd rather live with.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
