/** opening: two screens: headline, intro and a photo with two buttons and a rating, then a black screen where five parcel pieces open from a concertina into a strip (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" className="opening">
      <div className="opening__first">
        <div className="opening__grid wrap">
          <p className="m-text-3 opening__where">Leeds workshop, shipping UK &amp; EU</p>
          <p className="m-text-4 opening__intro">We print mailer boxes, cartons, tissue and stickers for brands that ship by the dozen, not the million.</p>
          <figure className="opening__photo">
            <div className="opening__frame">
              <img src="https://images.unsplash.com/photo-1715788080955-c43875bdeff7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cHJvZHVjdCUyMHBhY2thZ2luZyUyMGJveCUyMG1pbmltYWx8ZW58MXwyfHx8MTc5MTQ3NDQ3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="680" height="760" alt="A patterned printed box standing on a red surface" fetchPriority="high" />
            </div>
          </figure>
          <div className="opening__head">
            <h1 className="m-text-2 opening__title">Boxes small brands are proud to post.</h1>
            <div className="opening__actions">
              <a className="m-btn" href="#prices">
                <span className="m-btn__label">Price my boxes</span>
                <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </a>
              {" "}
              <a className="m-btn-2" href="#samples">
                <span className="m-btn__label">Get samples</span>
                <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M2 8h11M9 4l4 4-4 4" />
                </svg>
              </a>
              {" "}
              <div className="opening__rating">
                <span className="opening__stars" aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M8 1l2.1 4.6 5 .5-3.8 3.4 1.1 4.9L8 11.9l-4.4 2.5 1.1-4.9L.9 6.1l5-.5z" />
                  </svg>
                  <svg viewBox="0 0 16 16">
                    <path d="M8 1l2.1 4.6 5 .5-3.8 3.4 1.1 4.9L8 11.9l-4.4 2.5 1.1-4.9L.9 6.1l5-.5z" />
                  </svg>
                  <svg viewBox="0 0 16 16">
                    <path d="M8 1l2.1 4.6 5 .5-3.8 3.4 1.1 4.9L8 11.9l-4.4 2.5 1.1-4.9L.9 6.1l5-.5z" />
                  </svg>
                  <svg viewBox="0 0 16 16">
                    <path d="M8 1l2.1 4.6 5 .5-3.8 3.4 1.1 4.9L8 11.9l-4.4 2.5 1.1-4.9L.9 6.1l5-.5z" />
                  </svg>
                  <svg viewBox="0 0 16 16">
                    <path d="M8 1l2.1 4.6 5 .5-3.8 3.4 1.1 4.9L8 11.9l-4.4 2.5 1.1-4.9L.9 6.1l5-.5z" />
                  </svg>
                </span>
                {" "}
                <p><b>4.9 / 5</b> from 1,400 small brands since 2019</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="opening__second">
        <div className="opening__stage">
          <div className="opening__inner wrap">
            <div className="opening__lead cols">
              <p className="m-text-3">What goes in a parcel</p>
              <div>
                <h2 className="m-text-2">Five pieces make a parcel. We print all five from fifty.</h2>
                <p className="m-text">Mix them in one order: the same board, the same inks, one delivery and one invoice.</p>
              </div>
            </div>
            <ul className="opening__strip" data-8b-items="">
              <li className="opening__piece">
                <figure>
                  <div className="opening__pic">
                    <img src="https://images.unsplash.com/photo-1740842028123-56fd319de33a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FyZGJvYXJkJTIwYm94JTIwcGFja2FnaW5nfGVufDF8MHx8fDE3OTE0NzQ0Njd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" width="360" height="528" alt="A plain kraft mailer box in raking light" loading="lazy" />
                    <span className="opening__shade" aria-hidden="true" />
                  </div>
                  <figcaption>
                    <b className="m-text-4">Mailer boxes</b>
                    <span className="m-text">Self-locking, printed inside and out</span>
                  </figcaption>
                </figure>
              </li>
              <li className="opening__piece">
                <figure>
                  <div className="opening__pic">
                    <img src="https://images.unsplash.com/photo-1751991713869-7e5ae07db1fb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHByb2R1Y3QlMjBwYWNrYWdpbmclMjBib3glMjBtaW5pbWFsfGVufDF8Mnx8fDE3OTE0NzQ0NzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="360" height="528" alt="Printed product cartons standing in a row" loading="lazy" />
                    <span className="opening__shade" aria-hidden="true" />
                  </div>
                  <figcaption>
                    <b className="m-text-4">Cartons</b>
                    <span className="m-text">Tuck-end boxes for jars, bottles and bars</span>
                  </figcaption>
                </figure>
              </li>
              <li className="opening__piece">
                <figure>
                  <div className="opening__pic">
                    <img src="https://images.unsplash.com/photo-1646181868801-17e68a0e8cfe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dGlzc3VlJTIwcGFwZXIlMjBwYWNrYWdpbmd8ZW58MXwwfHx8MTc5MTQ3NDQ3MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" width="360" height="528" alt="An open box lined with pink tissue around a folded cloth" loading="lazy" />
                    <span className="opening__shade" aria-hidden="true" />
                  </div>
                  <figcaption>
                    <b className="m-text-4">Tissue</b>
                    <span className="m-text">One colour on acid-free 17 gsm sheets</span>
                  </figcaption>
                </figure>
              </li>
              <li className="opening__piece">
                <figure>
                  <div className="opening__pic">
                    <img src="https://images.unsplash.com/photo-1593747176945-ef77e62547eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3RpY2tlciUyMGxhYmVscyUyMHJvbGx8ZW58MXwwfHx8MTc5MTQ3NDQ5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" width="360" height="528" alt="A round black sticker with gold lettering on a yellow ground" loading="lazy" />
                    <span className="opening__shade" aria-hidden="true" />
                  </div>
                  <figcaption>
                    <b className="m-text-4">Stickers</b>
                    <span className="m-text">Seals, labels and thank-you dots</span>
                  </figcaption>
                </figure>
              </li>
              <li className="opening__piece">
                <figure>
                  <div className="opening__pic">
                    <img src="https://images.unsplash.com/photo-1567570670593-6596d461ad38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dGlzc3VlJTIwcGFwZXIlMjBwYWNrYWdpbmd8ZW58MXwwfHx8MTc5MTQ3NDQ3MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" width="360" height="528" alt="A kraft box sleeve filled with crinkled paper fill" loading="lazy" />
                    <span className="opening__shade" aria-hidden="true" />
                  </div>
                  <figcaption>
                    <b className="m-text-4">Inserts</b>
                    <span className="m-text">Crinkle fill and trays that hold things still</span>
                  </figcaption>
                </figure>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
