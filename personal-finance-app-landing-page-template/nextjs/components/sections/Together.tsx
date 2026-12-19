import type { CSSProperties } from 'react';

/** together: large statement about budgeting for two, a photo and three points */
export default function Together() {
  return (
    <section id="together" data-8b-section="together">
      <h2 className="together__statement m-text-3" data-8b-motion="fillWords" data-8b-split="words">Two people, one plan, and no more splitting the grocery bill on a napkin.</h2>
      <div className="together__grid">
        <figure className="together__photo" data-8b-motion="laneIn">
          <img src="https://images.unsplash.com/photo-1759229874865-20a8c780c86b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y291cGxlJTIwc29mYSUyMGV2ZW5pbmclMjBob21lfGVufDF8MHx8fDE3OTE0NjI2NTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A couple in matching dark pajamas sharing tea in an armchair at home" width="1600" height="1200" loading="lazy" />
        </figure>
        <ul className="together__points" data-8b-items="" style={{ '--lane-shift': "1" } as CSSProperties}>
          <li data-8b-motion="laneIn">
            <h3 className="m-text-4">Shared lanes, private lanes</h3>
            <p className="m-text">Rent and groceries come out of lanes you both fill. Everything else stays yours, and stays private.</p>
          </li>
          <li data-8b-motion="laneIn">
            <h3 className="m-text-4">A number for each of you</h3>
            <p className="m-text">Two safe-to-spend figures on the home screen: one for you, one for the house.</p>
          </li>
          <li data-8b-motion="laneIn">
            <h3 className="m-text-4">Settle up in one tap</h3>
            <p className="m-text">At month’s end Allot shows who is ahead and evens it out with a single transfer you both approve.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
