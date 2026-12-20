/** materials: four cloths with a photo, a name and a line each under a lead that fills with ink as you scroll */
export default function Fabrics() {
  return (
    <section id="fabrics" data-8b-section="materials" aria-labelledby="fabrics-title">
      <div className="fab-head">
        <h2 id="fabrics-title" className="m-text-3">What it is made of</h2>
        <p className="m-text-5 fab-lead" data-8b-motion="inkFill" data-8b-split="words">Four cloths, chosen because they soften with washing and toughen with wear. No glitter, no plastic prints, nothing that scratches.</p>
      </div>
      <ul className="fab-list" data-8b-items="">
        <li className="fab">
          <div className="m-capsule-2 fab__photo" data-8b-motion="capsuleIn">
            <img src="https://images.unsplash.com/photo-1651509245753-d2f551efd1b7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29yZHVyb3klMjBmYWJyaWN8ZW58MXwxfHx8MTc5MTQ2MjcyM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Folded lengths of cotton cloth in yellows, reds and pinks" width="3456" height="5184" loading="lazy" />
          </div>
          <h3 className="m-text-6 fab__name" data-8b-motion="roll" data-8b-enter="90%">Organic cotton jersey</h3>
          <p className="m-text fab__line">Soft enough for skin that flares up, strong enough for a sixty-degree wash.</p>
        </li>
        <li className="fab">
          <div className="m-capsule-2 fab__photo" data-8b-motion="capsuleIn">
            <img src="https://images.unsplash.com/photo-1790608650972-7d0c3b5dc28c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y29yZHVyb3klMjBmYWJyaWN8ZW58MXwxfHx8MTc5MTQ2MjcyM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Close-up of orange needle cord with deep ribs" width="5152" height="7728" loading="lazy" />
          </div>
          <h3 className="m-text-6 fab__name" data-8b-motion="roll" data-8b-enter="90%">Needle cord</h3>
          <p className="m-text fab__line">Woven tight, so knees wear slowly and evenly instead of straight through.</p>
        </li>
        <li className="fab">
          <div className="m-capsule-2 fab__photo" data-8b-motion="capsuleIn">
            <img src="https://images.unsplash.com/photo-1772516912392-c518e2b197fd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d2F0ZXIlMjBkcm9wcyUyMGZhYnJpY3xlbnwxfDF8fHwxNzkxNDYyNzIzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" alt="Water beading on a bright blue waterproof fabric" width="4284" height="5712" loading="lazy" />
          </div>
          <h3 className="m-text-6 fab__name" data-8b-motion="roll" data-8b-enter="90%">Recycled shell</h3>
          <p className="m-text fab__line">Raincoats spun from used bottles, with every seam taped against the wet.</p>
        </li>
        <li className="fab">
          <div className="m-capsule-2 fab__photo" data-8b-motion="capsuleIn">
            <img src="https://images.unsplash.com/photo-1714680224794-3c8d99d45c8f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8eWFybiUyMHNrZWlucyUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTE0NjI3MjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Balls of lambswool yarn in red, yellow, green, blue and lilac" width="4000" height="6000" loading="lazy" />
          </div>
          <h3 className="m-text-6 fab__name" data-8b-motion="roll" data-8b-enter="90%">Lambswool</h3>
          <p className="m-text fab__line">Knitted in the Scottish Borders and happy on a cool wool wash.</p>
        </li>
      </ul>
    </section>
  );
}
