/** aftercare: a sage-ground statement with three rules, a maintenance wash offer and a photo of a towel on a bonnet (animation: scene:aftercare-haze) */
export default function Aftercare() {
  return (
    <section id="aftercare" className="care" data-8b-section="aftercare">
      <div className="care__grid">
        <div className="care__text">
          <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
            <span className="m-cap__bracket" aria-hidden="true">[</span>
            <span className="m-cap__label">Aftercare</span>
            <span className="m-cap__bracket" aria-hidden="true">]</span>
          </p>
          <h2 className="m-text-2 care__statement" data-8b-split="words">A coating is not armour. Wash it gently, dry it softly, and the gloss you collected is the gloss you keep.</h2>
          <ul className="care__rules" data-8b-items=":scope > li">
            <li>
              <span className="care__marker" aria-hidden="true" />
              <span className="m-text">Two buckets, a clean mitt, never a brush.</span>
            </li>
            <li>
              <span className="care__marker" aria-hidden="true" />
              <span className="m-text">Rinse before you touch; dry with a plush towel.</span>
            </li>
            <li>
              <span className="care__marker" aria-hidden="true" />
              <span className="m-text">Bring it back once a year — the check is free.</span>
            </li>
          </ul>
          <div className="care__offer">
            <p className="m-text-4">Maintenance wash every six to eight weeks, £95.</p>
            {" "}
            <a className="m-link" href="#contact">
              <span className="m-link__label">Book a maintenance wash</span>
            </a>
          </div>
        </div>
        <figure className="care__photo">
          <img src="https://images.unsplash.com/photo-1761934657948-708146148588?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWljcm9maWJlciUyMHRvd2VsJTIwY2FyfGVufDF8MHx8fDE3OTEzODEwNzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=890&amp;q=60" alt="A grey microfibre towel folded on the glossy black bonnet of a car" width="1600" height="1067" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
