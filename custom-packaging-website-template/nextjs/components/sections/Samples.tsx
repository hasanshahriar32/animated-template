import type { CSSProperties } from 'react';

/** samples: orange section with the sample pack offer and six tiles that pack into a kit (animation: scene:samples) */
export default function Samples() {
  return (
    <section id="samples" data-8b-section="samples">
      <div className="wrap samples__grid cols">
        <div className="samples__aside">
          <p className="m-text-3">The sample pack</p>
          <h2 className="m-text-2">Hold one before you order.</h2>
          <p className="m-text">Every box style, board and tissue we make in one pack, so you can feel the weight and test your product inside. £12, taken off your first order.</p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn__label">Order a sample pack</span>
            <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </div>
        <div className="samples__kit">
          <span className="samples__outline" aria-hidden="true" />
          {" "}
          <ul className="samples__tiles" data-8b-items="" data-8b-fixed="6" data-8b-box="samples-kit">
            <li className="samples__tile" data-8b-box="samples-tile" style={{ '--samples-li-samples-tile-rotate-from': "-8deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1575833948662-cc99178abbb8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FuZGxlJTIwYm94JTIwcGFja2FnaW5nfGVufDF8MHx8fDE3OTE0NzQ0OTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="300" height="300" alt="An open kraft box seen from above" loading="lazy" />
              <span>Kraft mailer</span>
            </li>
            <li className="samples__tile" data-8b-box="samples-tile" style={{ '--samples-li-samples-tile-rotate-from': "5deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1759563871375-d5b140f6646e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2FuZGxlJTIwYm94JTIwcGFja2FnaW5nfGVufDF8MHx8fDE3OTE0NzQ0OTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="300" height="300" alt="A white gift box tied with ribbon and a wax seal" loading="lazy" />
              <span>White gift box</span>
            </li>
            <li className="samples__tile" data-8b-box="samples-tile" style={{ '--samples-li-samples-tile-rotate-from': "-4deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1771848194269-2e3b89b6465b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3RpY2tlciUyMGxhYmVscyUyMHJvbGx8ZW58MXwwfHx8MTc5MTQ3NDQ5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="300" height="300" alt="A small kraft box with a round printed sticker on its lid" loading="lazy" />
              <span>Sticker sheet</span>
            </li>
            <li className="samples__tile" data-8b-box="samples-tile" style={{ '--samples-li-samples-tile-rotate-from': "7deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1631010231931-d2c396b444ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YnJhbmRlZCUyMG1haWxlciUyMGJveHxlbnwxfDB8fHwxNzkxNDc0NDY4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="300" height="300" alt="Two stacked kraft shipping boxes with blank labels" loading="lazy" />
              <span>Shipper box</span>
            </li>
            <li className="samples__tile" data-8b-box="samples-tile" style={{ '--samples-li-samples-tile-rotate-from': "-6deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1698376621013-c22a62d865b7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjJ8fGNhcmRib2FyZCUyMGJveCUyMHBhY2thZ2luZ3xlbnwxfDB8fHwxNzkxNDc0NDY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="300" height="300" alt="A white carton with a black lid floating above it" loading="lazy" />
              <span>Two-piece carton</span>
            </li>
            <li className="samples__tile" data-8b-box="samples-tile" style={{ '--samples-li-samples-tile-rotate-from': "4deg" } as CSSProperties}>
              <img src="https://images.unsplash.com/photo-1575833949203-ade5a03eb82c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Y2FuZGxlJTIwYm94JTIwcGFja2FnaW5nfGVufDF8MHx8fDE3OTE0NzQ0OTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="300" height="300" alt="Yellow pillar candles beside a small brown box" loading="lazy" />
              <span>Board swatches</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
