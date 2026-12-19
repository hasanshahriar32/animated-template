/** parcels: four recent client parcels as rows: tags, client, order, quote and a photo (animation: scene:parcels) */
export default function Parcels() {
  return (
    <section id="parcels" data-8b-section="parcels">
      <div className="wrap">
        <div className="parcels__head cols">
          <p className="m-text-3">Posted this season</p>
          <div>
            <h2 className="m-text-2">Recent parcels</h2>
            <p className="m-text">Four small brands, four first orders. Every one started with a sample pack and a phone call.</p>
          </div>
        </div>
        <div className="parcels__list" data-8b-items="" data-8b-fixed="4">
          <article className="parcels__row">
            <span className="parcels__rule" aria-hidden="true" data-8b-motion="crease" data-8b-enter="90%" />
            {" "}
            <div className="parcels__aside">
              <div className="parcels__tags">
                <span className="m-text-3">Coffee</span>
                <span className="m-text-3">Mailers</span>
              </div>
              <div className="parcels__client">
                <h3 className="m-text-4">Kiln Street Roasters</h3>
                <p className="m-text-5">Sheffield · 400 black mailers, white ink under the lid</p>
              </div>
              <blockquote className="parcels__note">
                <p>“Our subscribers film the lid opening now. That never happened with plain kraft.”</p>
                <cite className="m-text-5">Dana, founder</cite>
              </blockquote>
            </div>
            <div className="parcels__media">
              <div className="parcels__frame">
                <img src="https://images.unsplash.com/photo-1548777384-87d81d8ada40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGNvZmZlZSUyMGJhZyUyMHBhY2thZ2luZ3xlbnwxfDB8fHwxNzkxNDc0NDk3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" width="1100" height="880" alt="A black coffee pouch on a bed of roasted beans" loading="lazy" />
                <span className="parcels__shade" aria-hidden="true" />
              </div>
            </div>
          </article>
          <article className="parcels__row">
            <span className="parcels__rule" aria-hidden="true" data-8b-motion="crease" data-8b-enter="90%" />
            {" "}
            <div className="parcels__aside">
              <div className="parcels__tags">
                <span className="m-text-3">Candles</span>
                <span className="m-text-3">Cartons</span>
              </div>
              <div className="parcels__client">
                <h3 className="m-text-4">Hearth &amp; Wick</h3>
                <p className="m-text-5">York · 250 black cartons with a foil seal sticker</p>
              </div>
              <blockquote className="parcels__note">
                <p>“The proof came in three days and the run looked exactly like it.”</p>
                <cite className="m-text-5">Imran, owner</cite>
              </blockquote>
            </div>
            <div className="parcels__media">
              <div className="parcels__frame">
                <img src="https://images.unsplash.com/photo-1760804876364-33c5063a7540?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FuZGxlJTIwYm94JTIwcGFja2FnaW5nfGVufDF8MHx8fDE3OTE0NzQ0OTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" width="1100" height="880" alt="A black candle beside its matching black carton" loading="lazy" />
                <span className="parcels__shade" aria-hidden="true" />
              </div>
            </div>
          </article>
          <article className="parcels__row">
            <span className="parcels__rule" aria-hidden="true" data-8b-motion="crease" data-8b-enter="90%" />
            {" "}
            <div className="parcels__aside">
              <div className="parcels__tags">
                <span className="m-text-3">Skincare</span>
                <span className="m-text-3">Gift trays</span>
              </div>
              <div className="parcels__client">
                <h3 className="m-text-4">Moor Botanics</h3>
                <p className="m-text-5">Hebden Bridge · 120 gift trays with printed tissue</p>
              </div>
              <blockquote className="parcels__note">
                <p>“We needed 120 for Christmas. Nobody else would print fewer than a thousand.”</p>
                <cite className="m-text-5">Ruth, maker</cite>
              </blockquote>
            </div>
            <div className="parcels__media">
              <div className="parcels__frame">
                <img src="https://images.unsplash.com/photo-1765963449601-02d96e3dcfcb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cHJvZHVjdCUyMHBhY2thZ2luZyUyMGJveCUyMG1pbmltYWx8ZW58MXwyfHx8MTc5MTQ3NDQ3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" width="1100" height="880" alt="A skincare gift set laid in a kraft tray" loading="lazy" />
                <span className="parcels__shade" aria-hidden="true" />
              </div>
            </div>
          </article>
          <article className="parcels__row">
            <span className="parcels__rule" aria-hidden="true" data-8b-motion="crease" data-8b-enter="90%" />
            {" "}
            <div className="parcels__aside">
              <div className="parcels__tags">
                <span className="m-text-3">Honey</span>
                <span className="m-text-3">Trays</span>
              </div>
              <div className="parcels__client">
                <h3 className="m-text-4">Calder Bees</h3>
                <p className="m-text-5">Halifax · 300 six-jar trays in recycled board</p>
              </div>
              <blockquote className="parcels__note">
                <p>“The trays hold the jars still. Breakages went to zero.”</p>
                <cite className="m-text-5">Owen, beekeeper</cite>
              </blockquote>
            </div>
            <div className="parcels__media">
              <div className="parcels__frame">
                <img src="https://images.unsplash.com/photo-1777768785464-826af9f5d2e4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNhbmRsZSUyMGJveCUyMHBhY2thZ2luZ3xlbnwxfDB8fHwxNzkxNDc0NDk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" width="1100" height="880" alt="Six jars of honey standing in a cardboard tray" loading="lazy" />
                <span className="parcels__shade" aria-hidden="true" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
