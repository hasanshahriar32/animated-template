/** climb: held staircase of four stages of the night, each with a big word, a time, a line and a photo (demo: Warm-up, Duets, The big ballad, Key change) (animation: scene:climb) */
export default function Climb() {
  return (
    <section id="climb" data-8b-section="climb">
      <div className="cl-head">
        <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-4">How a night climbs</h2>
        <p className="m-text-5">Nobody walks in ready for the big one. A night here goes up in steps, and we set the lights, the queue and the bar to match each one.</p>
      </div>
      <div className="cl-track">
        <div className="cl-stage">
          <ol className="cl-steps" data-8b-items="" data-8b-fixed="4">
            <li className="cl-step">
              <h3 className="m-text-3 cl-word">Warm-up</h3>
              <p className="m-text-4 cl-meta"><strong>7pm</strong>Something everyone knows. Nobody is judging yet.</p>
              <figure className="cl-photo">
                <img src="https://images.unsplash.com/photo-1738156674456-97cdf7793bb7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTh8fGthcmFva2UlMjBzaW5naW5nfGVufDF8MHx8fDE3OTE0Njc1MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Five friends with their arms round each other singing loudly" width="1600" height="1067" loading="lazy" />
              </figure>
            </li>
            <li className="cl-step">
              <h3 className="m-text-3 cl-word">Duets</h3>
              <p className="m-text-4 cl-meta"><strong>9pm</strong>Grab a best friend or a brave stranger. Harmonies optional.</p>
              <figure className="cl-photo">
                <img src="https://images.unsplash.com/photo-1573219530924-458d5e74313b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZHVldCUyMHNpbmdpbmclMjBtaWNyb3Bob25lc3xlbnwxfDB8fHwxNzkxNDY3NTg2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Two singers share a duet in violet light" width="1600" height="1067" loading="lazy" />
              </figure>
            </li>
            <li className="cl-step">
              <h3 className="m-text-3 cl-word">The big ballad</h3>
              <p className="m-text-4 cl-meta"><strong>11pm</strong>Lights low, eyes closed, the whole room on the chorus.</p>
              <figure className="cl-photo">
                <img src="https://images.unsplash.com/photo-1660624723390-422b7874c6a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mjh8fGNyb3dkJTIwc2luZ2luZyUyMGhhbmRzJTIwdXB8ZW58MXwwfHx8MTc5MTQ2NzU4NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A crowd with their hands in the air under stage lights" width="1600" height="1067" loading="lazy" />
              </figure>
            </li>
            <li className="cl-step">
              <h3 className="m-text-3 cl-word">Key change</h3>
              <p className="m-text-4 cl-meta"><strong>1am</strong>The last chorus, one step higher. You will hit it.</p>
              <figure className="cl-photo">
                <img src="https://images.unsplash.com/photo-1696946909078-46dc28901ccf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGthcmFva2UlMjBzaW5naW5nfGVufDF8MHx8fDE3OTE0Njc1MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A young woman sings on a red-lit stage" width="1600" height="1067" loading="lazy" />
              </figure>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
