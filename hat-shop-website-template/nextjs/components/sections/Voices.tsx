/** voices: three customer quotes in a zigzag column, each with a handwritten signature on a yellow highlighter (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices">
      <div className="l-wrap">
        <h2 className="m-weave vc-title" data-8b-motion="weave" data-8b-enter="86%">
          <span className="m-weave__line"><span className="m-weave__big">worn</span> <span className="m-weave__small">in the wind on the Zubizuri, at weddings in Getxo</span></span>
          {" "}
          <span className="m-weave__line"><span className="m-weave__small">and to the</span> <span className="m-weave__big">market</span></span>
        </h2>
        <ul className="vc-list" data-8b-items="">
          <li className="vc-item">
            <blockquote className="m-quote">“I have a long, narrow head and every shop hat sat on me like a bucket. This one doesn't move, even crossing the bridge in a gale.”</blockquote>
            <p className="vc-by"><span className="m-sign">Mikel A.</span> <span className="m-text-3">grey fedora, made to measure</span></p>
          </li>
          <li className="vc-item">
            <blockquote className="m-quote">“They re-blocked my grandfather's felt from 1962 and kept his old band. It came back fitting me, not him.”</blockquote>
            <p className="vc-by"><span className="m-sign">Ane L.</span> <span className="m-text-3">restored trilby</span></p>
          </li>
          <li className="vc-item">
            <blockquote className="m-quote">“My wedding hat was cut from a swatch of my dress. Nobody looked at the shoes all day.”</blockquote>
            <p className="vc-by"><span className="m-sign">Laura P.</span> <span className="m-text-3">wide brim for a wedding</span></p>
          </li>
        </ul>
      </div>
    </section>
  );
}
