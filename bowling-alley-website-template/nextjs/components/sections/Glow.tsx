/** glow: "Lights out at nine": the yellow ground dims to black, the heading turns neon and colour pools fade in (animation: scene:glow) */
export default function Glow() {
  return (
    <section id="glow" data-8b-section="glow">
      <div className="gl-dim" aria-hidden="true" />
      <div className="gl-pools" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="gl-inner">
        <div className="gl-copy">
          <h2 className="m-text gl-title">Lights out<br />at nine</h2>
          <p className="m-text-2">Every Friday the house lights drop, the lanes glow and DJ Kwame takes requests until one. Neon balls, glowing pins and slushies that glow back at you.</p>
          <p className="m-text-3">Fridays 9pm to 1am · £9 a game · over-18s</p>
          {" "}
          <a className="m-btn-3" href="#contact">
            <span className="m-btn-3__label">Book a glow lane</span>
          </a>
        </div>
        <figure className="gl-photo">
          <img src="https://images.unsplash.com/photo-1671959986099-f7b6c63d9d00?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Ym93bGluZyUyMG5lb24lMjBsaWdodHN8ZW58MXwwfHx8MTc5MTU2Nzc1N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1160&q=60" alt="Bowling lanes lit in neon colours with balls waiting on the return" width="1600" height="1067" loading="lazy" />
          {" "}
          <div className="gl-desat" aria-hidden="true" />
        </figure>
      </div>
    </section>
  );
}
