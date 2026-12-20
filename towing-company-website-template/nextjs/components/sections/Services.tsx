/** services: five roadside jobs as a list with typical times, read against one held photo that changes per job (animation: scene:services) */
export default function Services() {
  return (
    <section id="services" className="sv" data-8b-section="services">
      <div className="sv__head">
        <h2 className="m-text-3" data-8b-motion="rise">Fixed at the kerb</h2>
        <p className="sv__intro m-text-2">Four in five call-outs end with you driving away. These are the jobs our crews do most, and how long they usually take once we are there.</p>
      </div>
      <div className="sv__body">
        <div className="sv__media" data-8b-items="" data-8b-fixed="5">
          <figure className="sv__pic">
            <img src="https://images.unsplash.com/photo-1597766353939-9d782bde7a2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8anVtcGVyJTIwY2FibGVzfGVufDF8MHx8fDE3OTE1NzA5NTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="1067" alt="Jump leads clamped to a car battery under an open bonnet" loading="lazy" />
          </figure>
          <figure className="sv__pic">
            <img src="https://images.unsplash.com/photo-1645445522156-9ac06bc7a767?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hhbmdpbmclMjBjYXIlMjB0eXJlfGVufDF8MHx8fDE3OTE1NzA5MjR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="1067" alt="Gloved hands fitting a wheel and tyre" loading="lazy" />
          </figure>
          <figure className="sv__pic">
            <img src="https://images.unsplash.com/photo-1595696389610-2d339d4573c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FyJTIwa2V5cyUyMGhhbmR8ZW58MXwwfHx8MTc5MTU3MDk1Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="1067" alt="A car key being handed from one person to another" loading="lazy" />
          </figure>
          <figure className="sv__pic">
            <img src="https://images.unsplash.com/photo-1709536240401-58dff8e8d597?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGV0cm9sJTIwcHVtcCUyMG5venpsZXxlbnwxfDB8fHwxNzkxNTcwOTU4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" width="1600" height="1200" alt="A fuel nozzle in the filler of a red car" loading="lazy" />
          </figure>
          <figure className="sv__pic">
            <img src="https://images.unsplash.com/photo-1593142927747-8c1b758967a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FyJTIwZW5naW5lJTIwYmF5JTIwb3BlbiUyMGhvb2R8ZW58MXwwfHx8MTc5MTU3MDkyNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="1600" height="1067" alt="The open engine bay of a pale blue car" loading="lazy" />
          </figure>
        </div>
        <ol className="sv__list" data-8b-items="" data-8b-fixed="5">
          <li className="sv__row">
            <span className="sv__mark sv__mark--wide" data-8b-motion="mark" data-8b-enter="52% toggle" aria-hidden="true" hidden />
            <span className="sv__mark sv__mark--narrow" data-8b-motion="mark" data-8b-enter="68% toggle" aria-hidden="true" hidden />
            <h3 className="sv__name m-text-4">Flat battery</h3>
            <p className="sv__time m-text-5">About 20 minutes</p>
            <p className="sv__what m-text">Jump started and tested, and replaced on the spot if it has had its day.</p>
          </li>
          <li className="sv__row">
            <span className="sv__mark sv__mark--wide" data-8b-motion="mark" data-8b-enter="52% toggle" aria-hidden="true" hidden />
            <span className="sv__mark sv__mark--narrow" data-8b-motion="mark" data-8b-enter="68% toggle" aria-hidden="true" hidden />
            <h3 className="sv__name m-text-4">Puncture</h3>
            <p className="sv__time m-text-5">About 25 minutes</p>
            <p className="sv__what m-text">Your spare fitted, or one of ours to get you home when the spare is flat too.</p>
          </li>
          <li className="sv__row">
            <span className="sv__mark sv__mark--wide" data-8b-motion="mark" data-8b-enter="52% toggle" aria-hidden="true" hidden />
            <span className="sv__mark sv__mark--narrow" data-8b-motion="mark" data-8b-enter="68% toggle" aria-hidden="true" hidden />
            <h3 className="sv__name m-text-4">Locked out</h3>
            <p className="sv__time m-text-5">About 30 minutes</p>
            <p className="sv__what m-text">Keys locked in, lost on a walk or snapped in the door, opened without a scratch.</p>
          </li>
          <li className="sv__row">
            <span className="sv__mark sv__mark--wide" data-8b-motion="mark" data-8b-enter="52% toggle" aria-hidden="true" hidden />
            <span className="sv__mark sv__mark--narrow" data-8b-motion="mark" data-8b-enter="68% toggle" aria-hidden="true" hidden />
            <h3 className="sv__name m-text-4">Wrong fuel</h3>
            <p className="sv__time m-text-5">About 60 minutes</p>
            <p className="sv__what m-text">The tank drained and flushed at the pump before the wrong fuel reaches the engine.</p>
          </li>
          <li className="sv__row">
            <span className="sv__mark sv__mark--wide" data-8b-motion="mark" data-8b-enter="52% toggle" aria-hidden="true" hidden />
            <span className="sv__mark sv__mark--narrow" data-8b-motion="mark" data-8b-enter="68% toggle" aria-hidden="true" hidden />
            <h3 className="sv__name m-text-4">Won't start</h3>
            <p className="sv__time m-text-5">About 45 minutes</p>
            <p className="sv__what m-text">A diagnosis at the kerb, and the common faults with starters, belts and sensors fixed there.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
