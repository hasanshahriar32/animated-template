/** seasons: the year sideways: four season panels carried across a held screen, with giant season words (animation: scene:seasons) */
export default function Seasons() {
  return (
    <section id="seasons" data-8b-section="seasons">
      <div className="s-head">
        <h2 className="m-text-2" data-8b-motion="ink">The board follows the fruit</h2>
        <p className="m-text">Nine juices stay on the board all year, but what goes into them changes four times. When a grower stops sending, the juice comes off.</p>
      </div>
      <div className="s-pin">
        <div className="s-stage">
          <div className="s-track" data-8b-items="" data-8b-fixed="4">
            <article className="s-panel">
              <h3 className="s-word m-text-2">Winter</h3>
              <figure className="s-photo">
                <img src="https://images.unsplash.com/photo-1597986935464-52e8620b7aa8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Ymxvb2QlMjBvcmFuZ2UlMjBzbGljZWR8ZW58MXwwfHx8MTc5MTU2Nzc5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" width="1600" height="1205" alt="Two halves of a blood orange on a pale surface" loading="lazy" />
              </figure>
              <div className="s-info">
                <p className="m-text-3">December to April</p>
                <p className="m-text">Sicilian blood oranges arrive after the first cold nights and carry the board until Easter.</p>
                <ul className="s-juices">
                  <li>
                    <span className="m-text-4">No. 02 Blood run</span>
                    <span className="m-text-3">Blood orange, carrot, ginger, lime</span>
                  </li>
                  <li>
                    <span className="m-text-4">No. 06 Pink light</span>
                    <span className="m-text-3">Pink grapefruit, rosemary, apple</span>
                  </li>
                </ul>
              </div>
            </article>
            <article className="s-panel">
              <h3 className="s-word m-text-2">Spring</h3>
              <figure className="s-photo">
                <img src="https://images.unsplash.com/photo-1583932299032-289aad3c2d13?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHJodWJhcmJ8ZW58MXwxfHx8MTc5MTU2NzgxMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" width="1600" height="2400" alt="Pink stalks of rhubarb laid on a white cloth" loading="lazy" />
              </figure>
              <div className="s-info">
                <p className="m-text-3">March to May</p>
                <p className="m-text">Forced rhubarb, then the first outdoor stalks from Pilrig Park, and kale before it bolts.</p>
                <ul className="s-juices">
                  <li>
                    <span className="m-text-4">No. 09 Forced</span>
                    <span className="m-text-3">Rhubarb, apple, vanilla</span>
                  </li>
                  <li>
                    <span className="m-text-4">No. 05 Kale yard</span>
                    <span className="m-text-3">Kale, spinach, apple, lime</span>
                  </li>
                </ul>
              </div>
            </article>
            <article className="s-panel">
              <h3 className="s-word m-text-2">Summer</h3>
              <figure className="s-photo">
                <img src="https://images.unsplash.com/photo-1759686762997-64cd99f76846?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MzV8fHN0cmF3YmVycmllc3xlbnwxfDF8fHwxNzkxNTY3ODEyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" width="1600" height="2133" alt="A heap of ripe strawberries with their green tops" loading="lazy" />
              </figure>
              <div className="s-info">
                <p className="m-text-3">June to September</p>
                <p className="m-text">Perthshire berries in the boxes they were picked into. Ten weeks of pink, then gone.</p>
                <ul className="s-juices">
                  <li>
                    <span className="m-text-4">No. 06 Pink light</span>
                    <span className="m-text-3">Strawberry, rosemary, apple</span>
                  </li>
                  <li>
                    <span className="m-text-4">No. 08 Cold snap</span>
                    <span className="m-text-3">Raspberry, mint, lime</span>
                  </li>
                </ul>
              </div>
            </article>
            <article className="s-panel">
              <h3 className="s-word m-text-2">Autumn</h3>
              <figure className="s-photo">
                <img src="https://images.unsplash.com/photo-1662158014784-5c35f0a328c3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YXBwbGVzJTIwb3JjaGFyZCUyMGF1dHVtbnxlbnwxfDF8fHwxNzkxNTY3ODE0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" width="1600" height="2400" alt="A heap of red apples" loading="lazy" />
              </figure>
              <div className="s-info">
                <p className="m-text-3">September to November</p>
                <p className="m-text">Scottish apples and pears, beetroot at its sweetest, and the last carrots before the frost.</p>
                <ul className="s-juices">
                  <li>
                    <span className="m-text-4">No. 04 The pear</span>
                    <span className="m-text-3">Pear, fennel, lemon</span>
                  </li>
                  <li>
                    <span className="m-text-4">No. 03 Beet street</span>
                    <span className="m-text-3">Beetroot, apple, lemon, ginger</span>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
