/** land: a huge heading that the photo surges up through, with four notes on the land under it (no sprinklers, sheep, fescue, protected dunes) (animation: scene:land) */
export default function Land() {
  return (
    <section id="land" data-8b-section="land">
      <div className="ld-stage">
        <h2 className="ld-head m-text-4 wrap" id="land-head" data-8b-copies="1" data-8b-box="ld-head@section">Fescue, sand and weather</h2>
        <div className="ld-field" data-8b-box="ld-field@section">
          <div className="ld-photo">
            <img src="https://images.unsplash.com/photo-1773177899512-ee36ac3fa6dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZHVuZSUyMGdyYXNzJTIwY2xvc2UlMjB1cHxlbnwxfDB8fHwxNzkxNTcxMjE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="1067" alt="Long dune grass leaning in the wind under a grey sky" loading="lazy" />
          </div>
          <ul className="ld-notes wrap" data-8b-items="" data-8b-fixed="4">
            <li>
              <h3 className="m-text-5">No sprinklers</h3>
              <p className="m-text-2">The fairways run brown in a dry August, as a links should, and the ball runs with them.</p>
            </li>
            <li>
              <h3 className="m-text-5">Sheep in winter</h3>
              <p className="m-text-2">A flock from the farm behind the dunes grazes the rough from November to March.</p>
            </li>
            <li>
              <h3 className="m-text-5">Native fescue</h3>
              <p className="m-text-2">Greens cut at five millimetres, never lower, and fed twice a year with seaweed.</p>
            </li>
            <li>
              <h3 className="m-text-5">Protected dunes</h3>
              <p className="m-text-2">Skylarks nest in the rough between the 13th and 16th; those areas are out of bounds in spring.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
