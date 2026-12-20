/** lineup: this weekend's six stalls as cards on a sideways track over a tilted band of slogans (demo: Ember & Bone, Noodle Hands, Luz Taquería, Steam Room, Bao Down, Churro Riot) (animation: scene:lineup) */
export default function Lineup() {
  return (
    <section id="lineup" className="g-light" data-8b-section="lineup">
      <div className="lu-head l-wrap">
        <h2 className="m-text-2 lu-title">This weekend's stalls</h2>
        <p className="m-text lu-lede">Six of our forty, chosen for this weekend. A quarter of the lot changes every month, so no two nights taste the same.</p>
      </div>
      <div className="lu-stage-room">
        <div className="lu-stage">
          <div className="lu-band-wrap">
            <ul className="m-band lu-band">
              <li className="m-band__item">Forty stalls</li>
              <li className="m-band__item">Twelve cuisines</li>
              <li className="m-band__item">One car park</li>
              <li className="m-band__item">Nothing twice</li>
            </ul>
          </div>
          <ol className="lu-track" data-8b-items="" data-8b-box="lineup-track@section">
            <li className="lu-card m-surface-2">
              <img src="https://images.unsplash.com/photo-1789838810583-47fc52f47bb2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHNrZXdlcnMlMjBncmlsbCUyMGZsYW1lfGVufDF8MHx8fDE3OTE0NjY3NjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" width="1600" height="1067" loading="lazy" alt="Rows of meat skewers cooking over glowing coals" />
              {" "}
              <h3 className="m-text-3">Ember &amp; Bone</h3>
              <p className="m-text">Lamb shoulder and chicken thigh skewers over binchotan, finished with chilli salt and lime.</p>
              <p className="m-text-4 lu-meta">From £7 · Fire Row</p>
            </li>
            <li className="lu-card m-surface-2">
              <img src="https://images.unsplash.com/photo-1790006696761-41eb4341b77b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHN0cmVldCUyMGZvb2QlMjB2ZW5kb3IlMjBjb29raW5nJTIwbmlnaHR8ZW58MXwxfHx8MTc5MTQ2Njc2Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" width="1600" height="2400" loading="lazy" alt="A cook tossing stir-fried noodles on a wide griddle at a night stall" />
              {" "}
              <h3 className="m-text-3">Noodle Hands</h3>
              <p className="m-text">Biang biang noodles stretched and slapped on the counter while you watch, tossed in cumin chilli oil.</p>
              <p className="m-text-4 lu-meta">From £9 · Noodle Alley</p>
            </li>
            <li className="lu-card m-surface-2">
              <img src="https://images.unsplash.com/photo-1640983743761-4f0e0204bc58?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhhbmQlMjBob2xkaW5nJTIwdGFjb3xlbnwxfDB8fHwxNzkxNDY2NzkzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" width="1600" height="1067" loading="lazy" alt="Tacos on a plate with lime squeezed over them" />
              {" "}
              <h3 className="m-text-3">Luz Taquería</h3>
              <p className="m-text">Al pastor shaved off the spit onto blue-corn tortillas with pineapple, onion and salsa roja.</p>
              <p className="m-text-4 lu-meta">From £8 · Fire Row</p>
            </li>
            <li className="lu-card m-surface-2">
              <img src="https://images.unsplash.com/photo-1722634765542-0eb8e8d8c11d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGR1bXBsaW5nc3xlbnwxfDB8fHwxNzkxNDY2ODAwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" width="1600" height="1067" loading="lazy" alt="A bamboo basket of steamed dumplings on a wooden table" />
              {" "}
              <h3 className="m-text-3">Steam Room</h3>
              <p className="m-text">Pork and chive dumplings folded all evening and steamed by the dozen, black vinegar on the side.</p>
              <p className="m-text-4 lu-meta">From £7 · Noodle Alley</p>
            </li>
            <li className="lu-card m-surface-2">
              <img src="https://images.unsplash.com/photo-1709203792324-7b3cb7daa458?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YmFvJTIwYnVuc3xlbnwxfDB8fHwxNzkxNDY2Nzk2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=740&q=60" width="1600" height="837" loading="lazy" alt="A soft bao bun filled with pork and lettuce" />
              {" "}
              <h3 className="m-text-3">Bao Down</h3>
              <p className="m-text">Pillowy bao with crispy pork belly, peanut crumb, coriander and quick pickles.</p>
              <p className="m-text-4 lu-meta">From £6 · Noodle Alley</p>
            </li>
            <li className="lu-card m-surface-2">
              <img src="https://images.unsplash.com/photo-1701715149814-4951c63f681b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNodXJyb3MlMjBzdWdhcnxlbnwxfDB8fHwxNzkxNDY2Nzk0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" width="1600" height="1067" loading="lazy" alt="A coil of churro being cut on a plate" />
              {" "}
              <h3 className="m-text-3">Churro Riot</h3>
              <p className="m-text">Churros piped to order, rolled in cinnamon sugar and dunked in chocolate or dulce de leche.</p>
              <p className="m-text-4 lu-meta">From £5 · Sweet Corner</p>
            </li>
          </ol>
        </div>
        <div className="lu-stage-room-space" aria-hidden="true" hidden />
      </div>
    </section>
  );
}
