import type { CSSProperties } from 'react';

/** rules: five house rules as plates with a photo, travelling sideways under a held heading (animation: scene:rules) */
export default function Rules() {
  return (
    <section id="rules" data-8b-section="rules">
      <div className="rl-pin" data-8b-box="rules-pin@section">
        <div className="wrap rl-head">
          <h2 className="m-text-3">The house rules</h2>
          {" "}
          <span className="m-badge" data-8b-motion="ellipse">
            <svg className="m-badge__ring" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="50" cy="25" rx="48" ry="22" pathLength="1" />
            </svg>
            <span className="m-badge__label">Written on the van</span>
          </span>
        </div>
        <ul className="rl-track" data-8b-items="" data-8b-box="rules-track@section">
          <li className="rl-plate m-surface-2" data-8b-box="rules-plate" style={{ '--rules-depth': "150px" } as CSSProperties}>
            <figure className="rl-photo">
              <img src="https://images.unsplash.com/photo-1719050817004-c76eb7c75c99?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fG1hbiUyMGZpeGluZyUyMGRvb3J8ZW58MXwwfHx8MTc5MTU1MjkxOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="A locksmith kneeling at a steel door with his tools beside him" width="1600" height="1225" loading="lazy" />
            </figure>
            <div className="rl-copy">
              <h3 className="m-text-5">We quote before we touch it</h3>
              <p className="m-text">The price you hear on the phone is the price on the invoice. If the job turns out bigger, we stop and ask.</p>
            </div>
          </li>
          <li className="rl-plate m-surface-5" data-8b-box="rules-plate" style={{ '--rules-depth': "60px" } as CSSProperties}>
            <figure className="rl-photo">
              <img src="https://images.unsplash.com/photo-1674726240969-080afce91514?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGhhbmRzJTIwa2V5cyUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE1NTI5ODJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Hands working a small part in a bench vice" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="rl-copy">
              <h3 className="m-text-5">We pick before we drill</h3>
              <p className="m-text">Most locks open without a mark. Drilling is the last resort, and you hear why before it happens.</p>
            </div>
          </li>
          <li className="rl-plate m-surface-3" data-8b-box="rules-plate" style={{ '--rules-depth': "190px" } as CSSProperties}>
            <figure className="rl-photo">
              <img src="https://images.unsplash.com/photo-1654944932733-bca31b703dd7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZG9vciUyMGtleWhvbGV8ZW58MXwxfHx8MTc5MTU1MjkzNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="A bunch of keys left in the lock of a timber door" width="1600" height="2133" loading="lazy" />
            </figure>
            <div className="rl-copy">
              <h3 className="m-text-5">We check who we let in</h3>
              <p className="m-text">Before we open a home we ask for ID or proof of address. It takes a minute, and it's the point.</p>
            </div>
          </li>
          <li className="rl-plate m-surface-4" data-8b-box="rules-plate" style={{ '--rules-depth': "90px" } as CSSProperties}>
            <figure className="rl-photo">
              <img src="https://images.unsplash.com/photo-1641209678164-a2eb4b565f60?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2V5JTIwc2hvcHxlbnwxfDB8fHwxNzkxNTUyOTUwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Rows of key blanks hanging on a workshop wall" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="rl-copy">
              <h3 className="m-text-5">Your key codes stay here</h3>
              <p className="m-text">The cut codes for your keys live in our safe, not in a spreadsheet. Nobody copies them without your say-so.</p>
            </div>
          </li>
          <li className="rl-plate m-surface-2" data-8b-box="rules-plate" style={{ '--rules-depth': "160px" } as CSSProperties}>
            <figure className="rl-photo">
              <img src="https://images.unsplash.com/photo-1787722907565-0973c641e285?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGxvY2slMjBjeWxpbmRlcnxlbnwxfDB8fHwxNzkxNTUyOTI3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="A brass padlock on the latch of a white door" width="1600" height="1280" loading="lazy" />
            </figure>
            <div className="rl-copy">
              <h3 className="m-text-5">We will never</h3>
              <p className="m-text">Leave a door that doesn't close properly, add a night fee we didn't mention, or sell you a lock you don't need.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
