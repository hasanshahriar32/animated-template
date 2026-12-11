import type { CSSProperties } from 'react';

/** rides: dark band: a group-ride photo opens from a slit while the two words of the heading part, then a date list and a join button (animation: scene:rides) */
export default function Rides() {
  return (
    <section id="rides" data-8b-section="rides" className="on-dark">
      <div className="rides__stage">
        <figure className="rides__band">
          <img src="https://images.unsplash.com/photo-1787058835509-e3bb95bd4854?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z3JvdXAlMjBjeWNsaW5nJTIwY2l0eXxlbnwxfDB8fHwxNzkxNTY3NjA2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1430&amp;q=60" width="1600" height="1083" alt="Seen from above, a group of cyclists riding across sunlit tarmac with long shadows" loading="lazy" />
          <span className="rides__tint" aria-hidden="true" />
        </figure>
        <h2 className="m-text-3 rides__title"><span className="rides__half">Saturday</span> <span className="rides__half">rides</span></h2>
      </div>
      <div className="rides__body l-wrap">
        <p className="m-text-5 rides__lead" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Every Saturday at 9:30 from stand A. Free with any day hire: a leader at the front, a sweeper at the back and a café stop halfway.</p>
        <ul className="rides__dates" data-8b-items=":scope > li">
          <li className="rides__date" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
            <span className="m-text-4">Sat 10 Oct</span>
            <span className="m-text-6">Five Weirs and the Wicker</span>
            <span className="m-text-4">18 km · easy</span>
          </li>
          <li className="rides__date" data-8b-motion="rise" style={{ '--rise-delay': "0.08s" } as CSSProperties} data-8b-enter="90%">
            <span className="m-text-4">Sat 17 Oct</span>
            <span className="m-text-6">Porter valley to Ringinglow</span>
            <span className="m-text-4">26 km · steady</span>
          </li>
          <li className="rides__date" data-8b-motion="rise" style={{ '--rise-delay': "0.16s" } as CSSProperties} data-8b-enter="90%">
            <span className="m-text-4">Sat 24 Oct</span>
            <span className="m-text-6">The Bradfield loop</span>
            <span className="m-text-4">38 km · hills</span>
          </li>
          <li className="rides__date" data-8b-motion="rise" style={{ '--rise-delay': "0.24s" } as CSSProperties} data-8b-enter="90%">
            <span className="m-text-4">Sat 31 Oct</span>
            <span className="m-text-6">Tinsley canal at dusk</span>
            <span className="m-text-4">15 km · lights on</span>
          </li>
        </ul>
        {" "}
        <a className="m-btn-2 rides__join" href="#contact">
          <span className="m-btn__label">Join a ride</span>
        </a>
      </div>
    </section>
  );
}
