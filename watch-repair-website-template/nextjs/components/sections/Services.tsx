/** services: seven services with a from price, a description and a turnaround time, beside a sticky frame of photos (animation: scene:services) */
export default function Services() {
  return (
    <section id="services" className="l-cut" data-8b-section="services">
      <div className="l-wrap l-grid">
        <div className="services__head">
          <h2 className="services__title m-text-3"><span>Services</span> <span className="m-tone">and prices.</span></h2>
          <p className="services__lead m-text">Prices are where most watches land. You get a fixed quote once we have opened yours, and nothing starts until you say yes.</p>
        </div>
        <div className="services__frame" data-8b-items="" data-8b-fixed="7">
          <figure className="services__shot">
            <img src="https://images.unsplash.com/photo-1788125856697-04067c752525?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHdhdGNobWFrZXJ8ZW58MXwwfHx8MTc5MTQ3MTEyN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=780&q=60" alt="A watchmaker in glasses examining an open movement held in a case holder" width="1600" height="1200" loading="lazy" />
          </figure>
          <figure className="services__shot">
            <img src="https://images.unsplash.com/photo-1705888532119-0c6a5092947a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHNrZWxldG9uJTIwd2F0Y2h8ZW58MXwyfHx8MTc5MTQ3MTExN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="A modern steel watch and its reflection on black glass" width="1600" height="1600" loading="lazy" />
          </figure>
          <figure className="services__shot">
            <img src="https://images.unsplash.com/photo-1768337099580-edaa26766abc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8b2xkJTIwd2F0Y2glMjBkaWFsfGVufDF8MXx8fDE3OTE0NzExMjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Close-up of a cream watch dial with applied gold markers" width="1200" height="1600" loading="lazy" />
          </figure>
          <figure className="services__shot">
            <img src="https://images.unsplash.com/photo-1691865179028-1729b766a5cd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZGl2ZXIlMjB3YXRjaHxlbnwxfDF8fHwxNzkxNDcxMTI1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="Diver's watch with a blue wave dial and a rotating bezel" width="1382" height="1600" loading="lazy" />
          </figure>
          <figure className="services__shot">
            <img src="https://images.unsplash.com/photo-1786501135828-6927a8612593?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdhdGNobWFrZXJ8ZW58MXwwfHx8MTc5MTQ3MTEyN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=750&q=60" alt="Watchmaking tools, screwdrivers and boxed parts laid out on a wooden bench" width="1600" height="1246" loading="lazy" />
          </figure>
          <figure className="services__shot">
            <img src="https://images.unsplash.com/photo-1788125856730-2dc2c904e9bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHdhdGNobWFrZXJ8ZW58MXwwfHx8MTc5MTQ3MTEyN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=880&q=60" alt="A pocket watch movement clamped in a holder on a dark bench" width="1600" height="1065" loading="lazy" />
          </figure>
          <figure className="services__shot">
            <img src="https://images.unsplash.com/photo-1778339517444-8deebfc0bf00?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNsb2NrJTIwd29ya3Nob3B8ZW58MXwxfHx8MTc5MTQ3MTEzMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A clockmaker's workshop with wall clocks above a wooden counter" width="1200" height="1800" loading="lazy" />
          </figure>
        </div>
        <ol className="services__list" data-8b-items="" data-8b-fixed="7">
          <li className="services__row">
            <h3 className="m-text-5">Full service</h3>
            <p className="services__price m-text-5"><span className="m-text-6 m-tone">from</span> £240</p>
            <p className="services__desc m-text m-tone">Mechanical and automatic watches: dismantled, cleaned, oiled, regulated and pressure-tested.</p>
            <p className="services__time m-text-6">3–5 weeks</p>
            <span className="mark services-mark-1" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark services-mark-2" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="services__row">
            <h3 className="m-text-5">Quartz service</h3>
            <p className="services__price m-text-5"><span className="m-text-6 m-tone">from</span> £45</p>
            <p className="services__desc m-text m-tone">New cell, cleaned contacts, fresh gaskets and a pressure test, not just a battery.</p>
            <p className="services__time m-text-6">2–5 days</p>
            <span className="mark services-mark-3" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark services-mark-4" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="services__row">
            <h3 className="m-text-5">Crystal and dial care</h3>
            <p className="services__price m-text-5"><span className="m-text-6 m-tone">from</span> £60</p>
            <p className="services__desc m-text m-tone">Acrylic, mineral or sapphire crystals fitted. Dials cleaned, never repainted.</p>
            <p className="services__time m-text-6">1–2 weeks</p>
            <span className="mark services-mark-5" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark services-mark-6" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="services__row">
            <h3 className="m-text-5">Water-resistance test</h3>
            <p className="services__price m-text-5"><span className="m-text-6 m-tone">from</span> £35</p>
            <p className="services__desc m-text m-tone">A dry pressure test to the rated depth, new gaskets where needed and a printed result.</p>
            <p className="services__time m-text-6">While you wait</p>
            <span className="mark services-mark-7" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark services-mark-8" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="services__row">
            <h3 className="m-text-5">Case and bracelet</h3>
            <p className="services__price m-text-5"><span className="m-text-6 m-tone">from</span> £90</p>
            <p className="services__desc m-text m-tone">Brushed and polished by hand with the edges kept; stretched links tightened.</p>
            <p className="services__time m-text-6">1–2 weeks</p>
            <span className="mark services-mark-9" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark services-mark-10" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="services__row">
            <h3 className="m-text-5">Vintage restoration</h3>
            <p className="services__price m-text-5"><span className="m-text-6 m-tone">from</span> £450</p>
            <p className="services__desc m-text m-tone">Period parts found or made, original finishes kept, every stage photographed for you.</p>
            <p className="services__time m-text-6">Quoted</p>
            <span className="mark services-mark-11" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark services-mark-12" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
          <li className="services__row">
            <h3 className="m-text-5">Pocket watches and clocks</h3>
            <p className="services__price m-text-5"><span className="m-text-6 m-tone">from</span> £280</p>
            <p className="services__desc m-text m-tone">Fusee chains, verge escapements and carriage clock platforms, repaired on the same bench.</p>
            <p className="services__time m-text-6">4–8 weeks</p>
            <span className="mark services-mark-13" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
            <span className="mark services-mark-14" data-8b-motion="mark" data-8b-enter="62% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
          </li>
        </ol>
      </div>
    </section>
  );
}
