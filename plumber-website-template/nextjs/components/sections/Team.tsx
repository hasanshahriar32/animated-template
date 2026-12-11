import type { CSSProperties } from 'react';

/** team: four engineers in tall capsule portraits on a staggered row, each with a name, two tags and a line */
export default function Team() {
  return (
    <section id="team" className="l-clip" data-8b-section="team" aria-labelledby="team-title">
      <div className="tm__head">
        <h2 className="tm__title m-text-2" id="team-title" data-8b-motion="relay" data-8b-items=":scope > span">
          <span style={{ '--len': "9" } as CSSProperties}>Who turns</span>
          <span style={{ '--len': "2" } as CSSProperties}>up</span>
        </h2>
        <p className="tm__lead m-text-6">Four engineers, all employed by us, all Gas Safe registered. You get a name and a photo the evening before.</p>
      </div>
      <ul className="tm__list" data-8b-items=":scope > li">
        <li className="tm__card">
          <figure className="tm__pic" data-8b-motion="strip">
            <img src="https://images.unsplash.com/photo-1688841747582-41097036109d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZmVtYWxlJTIwZW5naW5lZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDA1MDkwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" width="1600" height="2400" alt="Kwame Mensah in a hard hat and orange high-visibility jacket, smiling" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Kwame Mensah</h3>
          <ul className="tm__facts">
            <li className="m-badge">Heating</li>
            <li className="m-badge">14 years</li>
          </ul>
          <p className="m-text-4">Boilers and system design. Gas Safe 000000.</p>
        </li>
        <li className="tm__card">
          <figure className="tm__pic" data-8b-motion="strip">
            <img src="https://images.unsplash.com/photo-1690166444493-b3f5fbcd4762?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZmVtYWxlJTIwZW5naW5lZXIlMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxNDA1MDkwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" width="1600" height="2406" alt="Aisha Rahman in orange workwear and a white hard hat, holding a set of drawings" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Aisha Rahman</h3>
          <ul className="tm__facts">
            <li className="m-badge">Heat pumps</li>
            <li className="m-badge">8 years</li>
          </ul>
          <p className="m-text-4">Surveys, heat loss and the grant paperwork. Gas Safe 000000.</p>
        </li>
        <li className="tm__card">
          <figure className="tm__pic" data-8b-motion="strip">
            <img src="https://images.unsplash.com/photo-1728516687003-58347d3412b3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHRyYWRlc21hbiUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0MDUwNjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" width="1600" height="2400" alt="Tom Hallam in a blue shirt, smiling, against a white wall" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Tom Hallam</h3>
          <ul className="tm__facts">
            <li className="m-badge">Plumbing</li>
            <li className="m-badge">11 years</li>
          </ul>
          <p className="m-text-4">Bathrooms, cylinders and anything wet.</p>
        </li>
        <li className="tm__card">
          <figure className="tm__pic" data-8b-motion="strip">
            <img src="https://images.unsplash.com/photo-1768421433981-46bb7881e3dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29ya3dlYXIlMjBwb3J0cmFpdCUyMG1hbnxlbnwxfDF8fHwxNzkxNDA1MDkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" width="1600" height="2844" alt="Callum Reid, bearded, in overalls and a bowler hat" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Callum Reid</h3>
          <ul className="tm__facts">
            <li className="m-badge">Callouts</li>
            <li className="m-badge">19 years</li>
          </ul>
          <p className="m-text-4">The night line, leaks and breakdowns. Gas Safe 000000.</p>
        </li>
      </ul>
    </section>
  );
}
