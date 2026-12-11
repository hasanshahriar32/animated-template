import OpStage from '@/components/ui/OpStage';

/** opening: a full-screen sunlit-room photo in blue duotone with a paper sheet laid over it: heading, intro, pencil note, two actions and a small drawn plan (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <OpStage>
        <div className="op-grid" aria-hidden="true" />
        <div className="op-print">
          <div className="op-frame m-duo">
            <picture className="op-pic">
              {" "}
              <source media="(max-width: 860px)" srcSet="https://images.unsplash.com/photo-1781364797259-ecb71d6632c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3VubGl0JTIwZW1wdHklMjByb29tJTIwd2luZG93JTIwbGlnaHQlMjBzaGFkb3dzfGVufDF8MHx8fDE3OTEzNjgwNjd8MA&ixlib=rb-4.1.0&auto=format&amp;fit=crop&amp;crop=left&amp;w=720&amp;h=1240&amp;q=60" width="720" height="1240" />
              {" "}
              <img srcSet="https://images.unsplash.com/photo-1781364797259-ecb71d6632c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3VubGl0JTIwZW1wdHklMjByb29tJTIwd2luZG93JTIwbGlnaHQlMjBzaGFkb3dzfGVufDF8MHx8fDE3OTEzNjgwNjd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1170&q=60 1170w, https://images.unsplash.com/photo-1781364797259-ecb71d6632c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3VubGl0JTIwZW1wdHklMjByb29tJTIwd2luZG93JTIwbGlnaHQlMjBzaGFkb3dzfGVufDF8MHx8fDE3OTEzNjgwNjd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60 1600w" sizes="(max-width: 767px) 390px, 125vw" className="op-photo" src="https://images.unsplash.com/photo-1781364797259-ecb71d6632c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3VubGl0JTIwZW1wdHklMjByb29tJTIwd2luZG93JTIwbGlnaHQlMjBzaGFkb3dzfGVufDF8MHx8fDE3OTEzNjgwNjd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Afternoon sun falling through tall old windows into an unrenovated room with bare plaster walls" width="1600" height="1067" fetchPriority="high" />
              {" "}
            </picture>
            {" "}
            <span className="m-duo__tone" aria-hidden="true" />
            {" "}
            <span className="op-beam" aria-hidden="true" />
            {" "}
            <span className="op-dim" aria-hidden="true" />
          </div>
        </div>
      </OpStage>
      <div className="op-second">
        <div className="op-sheet m-surface-2">
          <svg className="op-plan" viewBox="0 0 480 190" aria-hidden="true">
            {" "}
            <path pathLength="1" d="M10 10H470V180H10Z" />
            {" "}
            <path pathLength="1" d="M190 10V96M190 132V180" />
            {" "}
            <path pathLength="1" d="M190 96H300M330 96H470" />
            {" "}
            <path pathLength="1" d="M300 96A30 30 0 0 1 330 126" />
            {" "}
            <path pathLength="1" d="M190 132A36 36 0 0 0 154 96" />
            {" "}
            <path pathLength="1" className="thin" d="M40 10V2M160 10V2M40 6H160" />
            {" "}
            <path pathLength="1" className="thin" d="M210 180V188M450 180V188M210 184H450" />
            {" "}
            <path pathLength="1" className="thin" d="M350 30H450V76H350Z" />
            {" "}
          </svg>
          {" "}
          <h1 id="opening-title" className="m-text-3">One sheet of graph paper, one crew.</h1>
          <p className="m-text">Every Squarefoot job starts the same way: we measure your rooms square by square, draw what they could become and price it line by line. Then the people who drew it build it, from the first skip to the last skirting board.</p>
          <p className="m-note">one square on our paper = one square foot of your house</p>
          <div className="op-actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__tile" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
              <span className="m-btn__label">Book a free site visit</span>
            </a>
            {" "}
            <a className="m-link" href="#projects">See finished rooms</a>
          </div>
        </div>
      </div>
    </section>
  );
}
