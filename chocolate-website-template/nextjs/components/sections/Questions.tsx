/** questions: six questions as native details elements beside a heading and a write to us button */
export default function Questions() {
  return (
    <section id="questions" data-8b-section="questions">
      <div className="qu__side">
        <h2 className="m-text-2" data-8b-motion="light" data-8b-split="words">Good questions</h2>
        <div className="qu__ask">
          <p className="m-text-5">Not here? Write to us and someone from the bench will answer within a working day.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Write to us</span>
            <span className="m-btn__tile" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="14" height="14">
                <path d="M4 12 12 4M6 4h6v6" />
              </svg>
            </span>
          </a>
        </div>
      </div>
      <div className="qu__list" data-8b-items="">
        <details className="qu__item m-surface">
          <summary className="qu__q m-icon-2">
            <span>Do you deliver?</span>
            <span className="m-icon__mark" aria-hidden="true" />
          </summary>
          <p className="qu__a m-text-5">Across the UK in two working days, tracked and in insulated boxes. From June to August we post on Mondays and Tuesdays only, so nothing waits in a warm depot over a weekend.</p>
        </details>
        <details className="qu__item m-surface">
          <summary className="qu__q m-icon-2">
            <span>How long does a bar keep?</span>
            <span className="m-icon__mark" aria-hidden="true" />
          </summary>
          <p className="qu__a m-text-5">Twelve months in a cool, dark cupboard. Bonbons have fresh fillings: eat them within three weeks.</p>
        </details>
        <details className="qu__item m-surface">
          <summary className="qu__q m-icon-2">
            <span>Do you use nuts?</span>
            <span className="m-icon__mark" aria-hidden="true" />
          </summary>
          <p className="qu__a m-text-5">Yes: hazelnuts, walnuts and almonds come into the loft. Bars without nuts in the recipe are made on separate days, but we cannot promise they are free of traces.</p>
        </details>
        <details className="qu__item m-surface">
          <summary className="qu__q m-icon-2">
            <span>Are the bars vegan?</span>
            <span className="m-icon__mark" aria-hidden="true" />
          </summary>
          <p className="qu__a m-text-5">Every dark bar is: cacao and cane sugar only. Milk bars and some bonbons contain dairy, marked on each wrapper.</p>
        </details>
        <details className="qu__item m-surface">
          <summary className="qu__q m-icon-2">
            <span>Can we order gifts for a company?</span>
            <span className="m-icon__mark" aria-hidden="true" />
          </summary>
          <p className="qu__a m-text-5">From twenty boxes, with a printed card and delivery to several addresses. For December, write to us six weeks ahead.</p>
        </details>
        <details className="qu__item m-surface">
          <summary className="qu__q m-icon-2">
            <span>Do you sell wholesale?</span>
            <span className="m-icon__mark" aria-hidden="true" />
          </summary>
          <p className="qu__a m-text-5">To cafés, delis and restaurants in Scotland. Ask us for the trade list.</p>
        </details>
      </div>
    </section>
  );
}
