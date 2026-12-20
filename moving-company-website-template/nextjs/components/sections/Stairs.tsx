/** stairs: three poster lines, a round photo of a spiral stair, a lead line, a list of four and a small photo (animation: scene:stairs-turn) */
export default function Stairs() {
  return (
    <section id="stairs" data-8b-section="stairs">
      <h2 className="sr__title m-text-3"><span className="sr__line sr__line--1">Four flights.</span> <span className="sr__line sr__line--2">No lift.</span> <span className="sr__line sr__line--3">No fuss.</span></h2>
      <div className="sr__circle">
        <img src="https://images.unsplash.com/photo-1716879485595-3c14069fac43?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3BpcmFsJTIwc3RhaXJjYXNlJTIwbG9va2luZyUyMHVwfGVufDF8Mnx8fDE3OTE0NDM3Njl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A spiral stair seen from the bottom, winding up to a skylight" width="1000" height="1000" loading="lazy" />
      </div>
      <div className="sr__body">
        <p className="sr__lead m-text-2">Edinburgh is built upwards. Every crew trains on tenement stairs before it carries a single sofa.</p>
        <ul className="sr__kit m-text">
          <li>Stair-climbing trolley on every van</li>
          <li>Banister and newel guards</li>
          <li>A lookout on each landing</li>
          <li>Parking suspensions arranged for you</li>
        </ul>
        <figure className="sr__small" data-8b-motion="slashIn">
          <img src="https://images.unsplash.com/photo-1696922579805-9f22220912f5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c3RhaXJ3ZWxsJTIwb2xkJTIwYnVpbGRpbmclMjBiYW5pc3RlcnxlbnwxfDF8fHwxNzkxNDQ0MDUwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" alt="An old stairwell with a wrought-iron banister and a tall window" width="600" height="800" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
