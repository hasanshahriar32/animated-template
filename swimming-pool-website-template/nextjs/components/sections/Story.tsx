/** story: "( Since 1936 )": a short history in a paragraph and four dated lines beside two archive photos */
export default function Story() {
  return (
    <section id="story" data-8b-section="story" aria-labelledby="story-title">
      <div className="st-wrap u-wrap">
        <div className="st-text">
          <h2 className="st-title m-text-3" id="story-title" data-8b-motion="rise" data-8b-enter="90%">
            <span className="st-paren" aria-hidden="true">(</span>
            <span>Since 1936</span>
            <span className="st-paren" aria-hidden="true">)</span>
          </h2>
          <p className="m-text-7" data-8b-motion="rise" data-8b-enter="90%">Built by the town, saved by its swimmers.</p>
          <p className="m-text">Hartfield Lido opened in the summer of 1936 with a brass band and a swimming gala. It closed in 1989 when the boiler gave up, sat empty for fifteen summers, and reopened in 2004 after the Friends of Hartfield Lido raised the money to mend it, a good part of it in fivers at bake sales.</p>
          <ol className="st-dates" data-8b-items=":scope > li">
            <li>
              <span className="m-text-8">1936</span>
              <span className="m-text">Opened by the borough, free on Sunday mornings.</span>
            </li>
            <li>
              <span className="m-text-8">1989</span>
              <span className="m-text">Closed when the boiler broke and the council could not replace it.</span>
            </li>
            <li>
              <span className="m-text-8">2004</span>
              <span className="m-text">Reopened by the Friends, a charity run by its swimmers.</span>
            </li>
            <li>
              <span className="m-text-8">2019</span>
              <span className="m-text">Solar panels on the roof, and swimming all year round.</span>
            </li>
          </ol>
        </div>
        <div className="st-photos">
          <div className="m-photo" data-8b-motion="rise" data-8b-enter="90%">
            <img loading="lazy" src="https://images.unsplash.com/photo-1742416579049-5fc427690d33?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dmludGFnZSUyMHN3aW1taW5nJTIwcG9vbHxlbnwxfDB8fHwxNzkxNDU0NDY2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="800" height="634" alt="An archive photo of a diver mid-flip above a crowded outdoor pool" />
          </div>
          <div className="m-photo" data-8b-motion="rise" data-8b-enter="90%">
            <img loading="lazy" src="https://images.unsplash.com/photo-1684261422063-673cc5dab562?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHZpbnRhZ2UlMjBzd2ltbWluZyUyMHBvb2x8ZW58MXwwfHx8MTc5MTQ1NDQ2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" width="700" height="564" alt="An archive photo of a woman sitting at the edge of an open-air pool" />
          </div>
          {" "}
          <svg className="m-spark st-spark" viewBox="0 0 40 40" data-8b-motion="spark" aria-hidden="true" data-8b-enter="90%" data-8b-items=":scope > path">
            <path d="M20 3v9" pathLength="1" />
            <path d="M5 11l7 6" pathLength="1" />
            <path d="M35 11l-7 6" pathLength="1" />
          </svg>
        </div>
      </div>
    </section>
  );
}
