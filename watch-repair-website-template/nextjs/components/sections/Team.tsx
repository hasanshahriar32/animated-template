/** team: three watchmakers in staggered portraits, each with a role, a specialty and a quote */
export default function Team() {
  return (
    <section id="team" className="l-cut" data-8b-section="team">
      <div className="l-wrap l-grid">
        <div className="team__head">
          <h2 className="team__title m-text-3" data-8b-motion="rise" data-8b-items=""><span>Three watchmakers,</span> <span className="m-tone">one bench.</span></h2>
          <p className="team__lead m-text">Nobody here only answers the phone. Whoever picks up has a loupe on their forehead.</p>
        </div>
        <ul className="team__people" data-8b-items="">
          <li className="team__person">
            <figure className="team__photo" data-8b-motion="sweep">
              <img src="https://images.unsplash.com/photo-1772442125263-c9dd28bbd938?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjBqZXdlbGVyJTIwd29ya2JlbmNofGVufDF8MXx8fDE3OTE0NzEyMDh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Ines Calder holding a small part up to the light at her bench" width="1200" height="1600" loading="lazy" />
            </figure>
            <div className="team__text" data-8b-motion="rise" data-8b-items="">
              <h3 className="m-text-5">Ines Calder</h3>
              <p className="m-text-6 m-tone">Head watchmaker</p>
              <p className="m-text">Vintage chronographs and anything with a column wheel.</p>
              <p className="team__quote m-text">“I trained on my father’s bench, and I still use his lathe.”</p>
            </div>
          </li>
          <li className="team__person">
            <figure className="team__photo" data-8b-motion="sweep">
              <img src="https://images.unsplash.com/photo-1679134295342-511b334574ae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d2F0Y2htYWtlcnxlbnwxfDF8fHwxNzkxNDcxMTI5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Kwame Mensah in a pinstripe suit standing in front of a wooden door" width="1200" height="1797" loading="lazy" />
            </figure>
            <div className="team__text" data-8b-motion="rise" data-8b-items="">
              <h3 className="m-text-5">Kwame Mensah</h3>
              <p className="m-text-6 m-tone">Watchmaker</p>
              <p className="m-text">Modern automatics, water resistance and the timing bench.</p>
              <p className="team__quote m-text">“A watch should come back quieter than it went in.”</p>
            </div>
          </li>
          <li className="team__person">
            <figure className="team__photo" data-8b-motion="sweep">
              <img src="https://images.unsplash.com/photo-1788125856799-20f4b0023947?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2F0Y2htYWtlcnxlbnwxfDF8fHwxNzkxNDcxMTI5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Arthur Lindqvist in magnifying glasses burnishing a pivot with fine tools" width="1200" height="1600" loading="lazy" />
            </figure>
            <div className="team__text" data-8b-motion="rise" data-8b-items="">
              <h3 className="m-text-5">Arthur Lindqvist</h3>
              <p className="m-text-6 m-tone">Watchmaker and turner</p>
              <p className="m-text">Pocket watches, carriage clocks and parts that no longer exist.</p>
              <p className="team__quote m-text">“If it was made once, it can be made again.”</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
