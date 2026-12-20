/** grown: a plant's fourteen weeks in four photo frames that grow taller on a soil line (animation: scene:potting) */
export default function Grown() {
  return (
    <section id="grown" className="gr" data-8b-section="grown">
      <div className="gr__track">
        <div className="gr__stage">
          <div className="gr__head">
            <h2 className="m-text-3">Grown <span className="m-mark" data-8b-motion="mark" data-8b-enter="82%">Here</span>, Not Trucked In.</h2>
            <p className="m-text-6">Two thirds of what's on our benches starts life in the four polytunnels behind the car park. Our growers sow it, prick it out and pot it on in peat-free compost we mix on site, so it reaches you used to our weather, not a lorry.</p>
          </div>
          <div className="gr__bed">
            <span className="gr__soil" aria-hidden="true" />
            {" "}
            <ol className="gr__bench" data-8b-items="" data-8b-fixed="4">
              <li className="gr__step">
                <figure className="m-photo gr__frame">
                  <img alt="Seedlings with their first leaves coming up through dark soil" loading="lazy" src="https://images.unsplash.com/photo-1617891731698-b5b07e1b932a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2VlZGxpbmdzJTIwdHJheXxlbnwxfDJ8fHwxNzkxNDc0Njg2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" width="1200" height="1274" />
                </figure>
                <div className="gr__caption">
                  <p className="m-text-7 gr__week">Week 1 · Sown</p>
                  <p className="m-text-5">Seed trays on heated benches at nineteen degrees.</p>
                </div>
              </li>
              <li className="gr__step">
                <figure className="m-photo gr__frame">
                  <img alt="A young seedling with two leaves in a small black pot" loading="lazy" src="https://images.unsplash.com/photo-1615033332639-f6886b92e696?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8eW91bmclMjBwbGFudCUyMHNtYWxsJTIwcG90JTIwcmVwb3R0aW5nfGVufDF8MXx8fDE3OTE0NzQ2ODl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" width="1200" height="1800" />
                </figure>
                <div className="gr__caption">
                  <p className="m-text-7 gr__week">Week 4 · Pricked out</p>
                  <p className="m-text-5">Each seedling lifted into a cell of its own.</p>
                </div>
              </li>
              <li className="gr__step">
                <figure className="m-photo gr__frame">
                  <img alt="A sturdy young plant growing in a pot" loading="lazy" src="https://images.unsplash.com/photo-1682879398606-a9606229ecb2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8eW91bmclMjBwbGFudCUyMHNtYWxsJTIwcG90JTIwcmVwb3R0aW5nfGVufDF8MXx8fDE3OTE0NzQ2ODl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" width="1200" height="1807" />
                </figure>
                <div className="gr__caption">
                  <p className="m-text-7 gr__week">Week 9 · Potted on</p>
                  <p className="m-text-5">Moved up to a nine-centimetre pot to root.</p>
                </div>
              </li>
              <li className="gr__step">
                <figure className="m-photo gr__frame">
                  <img alt="Pink and white daisies flowering in a terracotta pot" loading="lazy" src="https://images.unsplash.com/photo-1589991279867-10e854e743f0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Zmxvd2VyaW5nJTIwcGxhbnQlMjBpbiUyMHBvdHxlbnwxfDF8fHwxNzkxNDc0NjkwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" width="1200" height="1800" />
                </figure>
                <div className="gr__caption">
                  <p className="m-text-7 gr__week">Week 14 · On the bench</p>
                  <p className="m-text-5">Hardened off outside, labelled, ready for your garden.</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
