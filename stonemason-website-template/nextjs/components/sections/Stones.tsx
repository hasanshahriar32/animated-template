/** stones: five stones as courses of a wall: photo, name, origin and a line (demo: Bath stone, Portland, York stone, Ham stone, Welsh slate) and a note on other stones (animation: scene:stones) */
export default function Stones() {
  return (
    <section id="stones" data-8b-section="stones" aria-labelledby="stones-title">
      <div className="st-head l-wrap">
        <h2 className="m-text-2" id="stones-title" data-8b-motion="lines" data-8b-split="lines">Five stones on the banker this year</h2>
        <p className="m-text-5">We cut what the building is already made of. These five pass through the yard most weeks; anything else we find and match.</p>
      </div>
      <ul className="st-wall" data-8b-items=":scope > li">
        <li className="st-course">
          <figure className="st-face">
            <img src="https://images.unsplash.com/photo-1786283724113-81304acee450?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aG9uZXklMjBsaW1lc3RvbmV8ZW58MXwwfHx8MTc5MTQwODg0MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1010&q=60" width="1600" height="1067" alt="A narrow lane between walls of honey-coloured limestone" loading="lazy" style={{ objectPosition: "80% 50%" }} />
          </figure>
          <div className="st-info">
            <div className="st-info__top">
              <h3 className="m-text-3">Bath stone</h3>
              <p className="m-text-4">Oolitic limestone · Corsham and Box</p>
            </div>
            <p className="m-text">Honey to cream, soft from the mine and hardening in the air. Ashlar, carving and the repair of Georgian fronts.</p>
          </div>
        </li>
        <li className="st-course">
          <figure className="st-face">
            <img src="https://images.unsplash.com/photo-1700887937875-988a05e36f4a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGltZXN0b25lJTIwdGV4dHVyZXxlbnwxfDB8fHwxNzkxNDA4NjQwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1050&q=60" width="1600" height="1067" alt="The rough white face of a hard limestone" loading="lazy" />
          </figure>
          <div className="st-info">
            <div className="st-info__top">
              <h3 className="m-text-3">Portland</h3>
              <p className="m-text-4">White limestone · Isle of Portland</p>
            </div>
            <p className="m-text">Hard, white and close-grained. Steps, plinths, memorials and anything that will be walked on or rained on.</p>
          </div>
        </li>
        <li className="st-course">
          <figure className="st-face">
            <img src="https://images.unsplash.com/photo-1624498875248-85153cd63b42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8eW9yayUyMHN0b25lJTIwcGF2aW5nfGVufDF8MHx8fDE3OTE0MDg4MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=850&q=60" width="1600" height="1067" alt="Grey sandstone blocks laid in courses with fine joints" loading="lazy" />
          </figure>
          <div className="st-info">
            <div className="st-info__top">
              <h3 className="m-text-3">York stone</h3>
              <p className="m-text-4">Sandstone · West Yorkshire</p>
            </div>
            <p className="m-text">Grey-buff and riven or sawn. Paving, sills, copings and hearths that take frost without complaint.</p>
          </div>
        </li>
        <li className="st-course">
          <figure className="st-face">
            <img src="https://images.unsplash.com/photo-1625771639802-9592eb926119?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8eW9yayUyMHN0b25lJTIwcGF2aW5nfGVufDF8MHx8fDE3OTE0MDg4MTd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=980&q=60" width="1600" height="1067" alt="Golden-brown stone blocks with a deep horizontal joint" loading="lazy" />
          </figure>
          <div className="st-info">
            <div className="st-info__top">
              <h3 className="m-text-3">Ham stone</h3>
              <p className="m-text-4">Shelly limestone · South Somerset</p>
            </div>
            <p className="m-text">Golden brown and iron-rich. Mullions, quoins and dressings on village houses and churches.</p>
          </div>
        </li>
        <li className="st-course">
          <figure className="st-face">
            <img src="https://images.unsplash.com/photo-1646004111839-2c7481cccfe9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2xhdGUlMjB0ZXh0dXJlfGVufDF8MHx8fDE3OTE0MDg2NDJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1110&q=60" width="1600" height="1067" alt="A dark grey slate surface crossed by fine cracks" loading="lazy" />
          </figure>
          <div className="st-info">
            <div className="st-info__top">
              <h3 className="m-text-3">Welsh slate</h3>
              <p className="m-text-4">Slate · North Wales</p>
            </div>
            <p className="m-text">Blue-grey, split thin or sawn thick. Hearths, plaques and letter cutting at its sharpest.</p>
          </div>
        </li>
      </ul>
      <p className="st-note l-wrap m-text-4">We also match Purbeck, Hornton, Doulting and reclaimed stone from the building itself.</p>
    </section>
  );
}
