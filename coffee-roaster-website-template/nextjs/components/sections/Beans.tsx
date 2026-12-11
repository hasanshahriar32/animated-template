/** beans: five coffees on the shelf with prices, notes and a turning round photo frame (animation: scene:beans) */
export default function Beans() {
  return (
    <section id="beans" data-8b-section="beans" className="beans">
      <div className="beans__head">
        <h2 className="lockup" data-8b-motion="lockup" data-8b-items=":scope > *">
          <span className="m-text-3">On the shelf</span>
          <span className="m-text-2">This week</span>
          <span className="m-text-3">250 g bags, roasted Thursday</span>
        </h2>
        <p className="beans__intro m-text">Five coffees, each roasted for the way it tastes best. Ask for it whole or ground for your brewer — we grind at the counter while you wait.</p>
      </div>
      <div className="beans__body">
        <ol className="beans__list" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="beans__row">
            <h3 className="beans__name m-text-2">Kivu</h3>
            <p className="m-text-3">Rwanda · washed · for filter</p>
            <p className="beans__notes m-text">Blackcurrant, cocoa nib and brown sugar. Bright in a pour-over, round in a cafetière.</p>
            <div className="beans__buy">
              <span className="m-text-5">£9.50</span>
              <a className="m-btn" href="#visit">
                <span className="m-btn__label">Add to bag</span>
              </a>
            </div>
          </li>
          <li className="beans__row">
            <h3 className="beans__name m-text-2">Guji</h3>
            <p className="m-text-3">Ethiopia · natural · for filter</p>
            <p className="beans__notes m-text">Strawberry, bergamot and honey. The one people come back for by name.</p>
            <div className="beans__buy">
              <span className="m-text-5">£10.50</span>
              <a className="m-btn" href="#visit">
                <span className="m-btn__label">Add to bag</span>
              </a>
            </div>
          </li>
          <li className="beans__row">
            <h3 className="beans__name m-text-2">Huila</h3>
            <p className="m-text-3">Colombia · washed · for anything</p>
            <p className="beans__notes m-text">Red apple, panela and almond. Easy in every brewer, good with milk.</p>
            <div className="beans__buy">
              <span className="m-text-5">£9.00</span>
              <a className="m-btn" href="#visit">
                <span className="m-btn__label">Add to bag</span>
              </a>
            </div>
          </li>
          <li className="beans__row">
            <h3 className="beans__name m-text-2">Cerrado</h3>
            <p className="m-text-3">Brazil · pulped natural · for espresso</p>
            <p className="beans__notes m-text">Hazelnut and milk chocolate. Our house espresso, pulled at the counter all day.</p>
            <div className="beans__buy">
              <span className="m-text-5">£8.00</span>
              <a className="m-btn" href="#visit">
                <span className="m-btn__label">Add to bag</span>
              </a>
            </div>
          </li>
          <li className="beans__row">
            <h3 className="beans__name m-text-2">Marcala</h3>
            <p className="m-text-3">Honduras · sugarcane decaf</p>
            <p className="beans__notes m-text">Toffee and orange peel. A decaf we drink after six without missing anything.</p>
            <div className="beans__buy">
              <span className="m-text-5">£9.00</span>
              <a className="m-btn" href="#visit">
                <span className="m-btn__label">Add to bag</span>
              </a>
            </div>
          </li>
        </ol>
        <div className="beans__stage">
          <div className="beans__frame">
            <div className="beans__turn">
              <div className="beans__shot">
                <img src="https://images.unsplash.com/photo-1549883498-9c1eb45b3cae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29mZmVlJTIwdGlufGVufDF8MHx8fDE3OTE1Njc3OTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A small bowl of roasted beans sunk in a sea of beans, seen from above" width="1600" height="1068" loading="lazy" />
              </div>
              <div className="beans__shot">
                <img src="https://images.unsplash.com/photo-1597472608214-05bb98cb7d03?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29mZmVlJTIwYmVhbnMlMjBpbiUyMGJvd2x8ZW58MXwwfHx8MTc5MTU2Nzc1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="Roasted beans in a clear glass bowl" width="1600" height="1067" loading="lazy" />
              </div>
              <div className="beans__shot">
                <img src="https://images.unsplash.com/photo-1743958488250-83982fb9dd2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNvZmZlZSUyMGJlYW5zJTIwaW4lMjBib3dsfGVufDF8MHx8fDE3OTE1Njc3NTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" alt="A cup and saucer filled to the brim with roasted beans" width="1600" height="1104" loading="lazy" />
              </div>
              <div className="beans__shot">
                <img src="https://images.unsplash.com/photo-1640591250947-01a91a0e94f1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGNvZmZlZSUyMGNvb2xpbmclMjB0cmF5JTIwYmVhbnN8ZW58MXwwfHx8MTc5MTU2Nzc4NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=470&q=60" alt="A darker espresso roast turning in the round cooling tray" width="1600" height="1280" loading="lazy" />
              </div>
              <div className="beans__shot">
                <img src="https://images.unsplash.com/photo-1673208127664-23a2f3b27921?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y29mZmVlJTIwY29vbGluZyUyMHRyYXklMjBiZWFuc3xlbnwxfDB8fHwxNzkxNTY3Nzg1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="Close view of evenly roasted beans" width="1600" height="1067" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
