/** makers: left heading and paragraph, right a list of ten workshops with city and what they make (animation: scene:makers) */
export default function Makers() {
  return (
    <section id="makers" data-8b-section="makers" aria-labelledby="makers-title">
      <div className="mk-head">
        <div className="mk-head__in">
          <h2 id="makers-title" className="m-text-2">Made by hands, not lines</h2>
          <p className="m-text">We buy from workshops small enough to answer the phone. Most make fewer than a hundred lamps a year, and we can tell you whose hands wired yours.</p>
        </div>
      </div>
      <ul className="mk-list" data-8b-items=":scope > li">
        <li className="mk-row">
          <span className="mk-name">Atelier Vass</span>
          <span className="mk-where m-text-3">
            <strong>Porto</strong>
            <span>Spun aluminium pendants</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Halden Works</span>
          <span className="mk-where m-text-3">
            <strong>Bergen</strong>
            <span>Oak and paper floor lamps</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Morrow &amp; Pike</span>
          <span className="mk-where m-text-3">
            <strong>Leeds</strong>
            <span>Enamel wall lights</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Studio Kiln</span>
          <span className="mk-where m-text-3">
            <strong>Stoke-on-Trent</strong>
            <span>Ceramic table lamps</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Oro Lume</span>
          <span className="mk-where m-text-3">
            <strong>Milan</strong>
            <span>Brass reading lights</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Fenwick Glass</span>
          <span className="mk-where m-text-3">
            <strong>Edinburgh</strong>
            <span>Blown glass shades</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Tallow</span>
          <span className="mk-where m-text-3">
            <strong>Copenhagen</strong>
            <span>Pleated linen shades</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Ninefold</span>
          <span className="mk-where m-text-3">
            <strong>Lisbon</strong>
            <span>Folded steel sconces</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Brae Metalworks</span>
          <span className="mk-where m-text-3">
            <strong>Dundee</strong>
            <span>Outdoor lanterns</span>
          </span>
        </li>
        <li className="mk-row">
          <span className="mk-name">Kasa Lab</span>
          <span className="mk-where m-text-3">
            <strong>Rotterdam</strong>
            <span>Dimmers and switches</span>
          </span>
        </li>
      </ul>
    </section>
  );
}
