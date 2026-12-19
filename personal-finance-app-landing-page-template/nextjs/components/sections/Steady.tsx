import type { CSSProperties } from 'react';

/** steady-pay: twelve monthly income bars that level out to one average line (demo: $4,000 a month) (animation: scene:steady) */
export default function Steady() {
  return (
    <section id="steady" data-8b-section="steady-pay">
      <div className="steady__head">
        <h2 className="m-text-3">Lumpy income, steady pay.</h2>
        <p className="m-text-6">Freelance, shifts, commission: Allot banks the big months and pays you the same amount on the first of every month, even when work is slow.</p>
      </div>
      <div className="steady__plot" style={{ '--a': ".5556" } as CSSProperties}>
        <ol className="steady__bars" data-8b-items="" aria-label="Income by month last year">
          <li className="bar" style={{ '--v': ".3333" } as CSSProperties} data-amount="2400">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Jan</span>
              <span className="bar__amount">$2.4k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".8472" } as CSSProperties} data-amount="6100">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Feb</span>
              <span className="bar__amount">$6.1k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".4444" } as CSSProperties} data-amount="3200">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Mar</span>
              <span className="bar__amount">$3.2k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".2222" } as CSSProperties} data-amount="1600">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Apr</span>
              <span className="bar__amount">$1.6k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".75" } as CSSProperties} data-amount="5400">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">May</span>
              <span className="bar__amount">$5.4k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".5972" } as CSSProperties} data-amount="4300">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Jun</span>
              <span className="bar__amount">$4.3k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".3889" } as CSSProperties} data-amount="2800">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Jul</span>
              <span className="bar__amount">$2.8k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".9444" } as CSSProperties} data-amount="6800">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Aug</span>
              <span className="bar__amount">$6.8k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".2778" } as CSSProperties} data-amount="2000">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Sep</span>
              <span className="bar__amount">$2.0k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".5" } as CSSProperties} data-amount="3600">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Oct</span>
              <span className="bar__amount">$3.6k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".7222" } as CSSProperties} data-amount="5200">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Nov</span>
              <span className="bar__amount">$5.2k</span>
            </span>
          </li>
          <li className="bar" style={{ '--v': ".6389" } as CSSProperties} data-amount="4600">
            <span className="bar__base" />
            <span className="bar__fill" />
            <span className="bar__over" />
            <span className="bar__label">
              <span className="bar__month m-text-5">Dec</span>
              <span className="bar__amount">$4.6k</span>
            </span>
          </li>
        </ol>
        <div className="steady__line" aria-hidden="true">
          <span className="m-text-5">Paid out: $4,000 a month</span>
        </div>
      </div>
      <p className="steady__note m-text">$48,000 came in unevenly last year, from $1,600 in April to $6,800 in August. Allot paid out the same $4,000 on the first of every month.</p>
    </section>
  );
}
