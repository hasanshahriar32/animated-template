/** bench: seven numbered parts as large rows, each with a note and a photo (animation: scene:bench-light) */
export default function Bench() {
  return (
    <section id="bench" data-8b-section="bench">
      <div className="l-wrap">
        <div className="bn-head" data-8b-motion="lift">
          <div className="m-head">
            <p className="m-head__label">The bench</p>
            <p className="m-head__meta">Seven parts, one rule</p>
          </div>
          <div className="l-intro">
            <h2 className="m-text-3">Every part earns its slot</h2>
            <p className="m-text bn-lead">We don't sell kits. Each part is chosen for your games, your room and your budget, and we will tell you where a cheaper part does the same job.</p>
          </div>
        </div>
        <ol className="bn-list" data-8b-items="">
          <li className="bn-row">
            <span className="m-text-4 bn-step">01</span>
            {" "}
            <h3 className="bn-name">Processor</h3>
            <p className="m-text-7 bn-note">Picked for the games you named on the call, not the biggest number. Most rigs get a mid-range chip and spend the difference on graphics.</p>
            <div className="bn-photo">
              <img src="https://images.unsplash.com/photo-1694444070793-13db645409f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGNwdSUyMHByb2Nlc3NvciUyMGNoaXB8ZW58MXwwfHx8MTc5MTQ2MjUyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Processor seated in its socket on a dark motherboard" width="480" height="360" loading="lazy" />
            </div>
          </li>
          <li className="bn-row">
            <span className="m-text-4 bn-step">02</span>
            {" "}
            <h3 className="bn-name">Graphics</h3>
            <p className="m-text-7 bn-note">Sized to your monitor. We test it at your resolution and refresh rate, then undervolt it so it runs cooler at the same frame rate.</p>
            <div className="bn-photo">
              <img src="https://images.unsplash.com/photo-1692049065982-fc40fa2d4403?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmdiJTIwcGMlMjBpbnRlcmlvcnxlbnwxfDF8fHwxNzkxNDYyNDc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Graphics card mounted inside a dark case" width="480" height="360" loading="lazy" />
            </div>
          </li>
          <li className="bn-row">
            <span className="m-text-4 bn-step">03</span>
            {" "}
            <h3 className="bn-name">Cooling</h3>
            <p className="m-text-7 bn-note">Air, all-in-one or a custom loop, decided by how loud your room may get. Every fan curve is set by ear in the workshop.</p>
            <div className="bn-photo">
              <img src="https://images.unsplash.com/photo-1788525315755-a70b7da90b0e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d2hpdGUlMjBwYyUyMGJ1aWxkfGVufDF8MHx8fDE3OTE0NjI0OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="White liquid cooling pump head on a motherboard" width="480" height="360" loading="lazy" />
            </div>
          </li>
          <li className="bn-row">
            <span className="m-text-4 bn-step">04</span>
            {" "}
            <h3 className="bn-name">Memory</h3>
            <p className="m-text-7 bn-note">Matched kits only, tuned to their rated speed and checked overnight. Two sticks, never one, and room to add two more.</p>
            <div className="bn-photo">
              <img src="https://images.unsplash.com/photo-1714071803594-de887dd5b9af?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cmFtJTIwbWVtb3J5JTIwc3RpY2tzfGVufDF8MHx8fDE3OTE0NjI1MjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Several memory modules laid out on a table" width="480" height="360" loading="lazy" />
            </div>
          </li>
          <li className="bn-row">
            <span className="m-text-4 bn-step">05</span>
            {" "}
            <h3 className="bn-name">Storage</h3>
            <p className="m-text-7 bn-note">A fast drive for the system and your current games, a big one for the library. Windows arrives clean, with no trial software.</p>
            <div className="bn-photo">
              <img src="https://images.unsplash.com/photo-1680598810629-8ddc88c90901?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNwdSUyMHByb2Nlc3NvciUyMGNoaXB8ZW58MXwwfHx8MTc5MTQ2MjUyM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Open hard drive showing its platter" width="480" height="360" loading="lazy" />
            </div>
          </li>
          <li className="bn-row">
            <span className="m-text-4 bn-step">06</span>
            {" "}
            <h3 className="bn-name">Power</h3>
            <p className="m-text-7 bn-note">Gold-rated or better, with headroom for the next graphics card. The cheapest place to cut corners, so we never do.</p>
            <div className="bn-photo">
              <img src="https://images.unsplash.com/photo-1746123725998-c0f6dcdda373?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2xlZXZlZCUyMHBjJTIwY2FibGVzfGVufDF8MHx8fDE3OTE0NjI1MTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Power supply cables laid out on a yellow surface" width="480" height="360" loading="lazy" />
            </div>
          </li>
          <li className="bn-row">
            <span className="m-text-4 bn-step">07</span>
            {" "}
            <h3 className="bn-name">Case &amp; cables</h3>
            <p className="m-text-7 bn-note">Chosen for airflow first and looks second. Cables are cut to length and sleeved by hand in the colour you pick.</p>
            <div className="bn-photo">
              <img src="https://images.unsplash.com/photo-1639004643331-9526630beb3d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNsZWV2ZWQlMjBwYyUyMGNhYmxlc3xlbnwxfDB8fHwxNzkxNDYyNTE5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" alt="Close-up of cables and components in a dark case" width="480" height="360" loading="lazy" />
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
