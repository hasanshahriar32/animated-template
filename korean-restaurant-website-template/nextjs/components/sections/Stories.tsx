/** stories: three guest quotes beside a sticky portrait frame that changes to the guest being read, with a rating line (animation: scene:stories) */
export default function Stories() {
  return (
    <section id="stories" data-8b-section="stories" className="l-rules" aria-labelledby="stories-title">
      <div className="l-wrap st-head">
        <h2 id="stories-title" className="m-text-2">Table talk <span className="m-ko" lang="ko">손님 이야기</span></h2>
        <div className="st-aside">
          <p className="st-lead m-text">What guests wrote to us after the coals went out.</p>
          <p className="m-text-4">4.9/5 · 1,280 reviews</p>
        </div>
      </div>
      <div className="l-wrap st-body">
        <div className="st-strip">
          <img className="st-face" src="https://images.unsplash.com/photo-1761026968170-de145510ca84?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9ydHJhaXQlMjBzbWlsaW5nJTIwd29tYW4lMjBkYXJrJTIwYmFja2dyb3VuZHxlbnwxfDF8fHwxNzkxNDcxMzc0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" alt="Hana Kim smiling, looking away" width="1600" height="2400" loading="lazy" />
          {" "}
          <img className="st-face" src="https://images.unsplash.com/photo-1655839916314-1f9d3a667b19?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHBvcnRyYWl0JTIwbWFuJTIwYmxhY2slMjBhbmQlMjB3aGl0ZXxlbnwxfDF8fHwxNzkxNDcxMzc2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" alt="Tom Avery in glasses, lit from one side" width="1600" height="2400" loading="lazy" />
          {" "}
          <img className="st-face" src="https://images.unsplash.com/photo-1786300737350-6610e1ba3733?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHBvcnRyYWl0JTIwc21pbGluZyUyMHdvbWFuJTIwZGFyayUyMGJhY2tncm91bmR8ZW58MXwxfHx8MTc5MTQ3MTM3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" alt="Priya Shah looking up at night" width="1600" height="2400" loading="lazy" />
        </div>
        <div className="st-quotes" data-8b-items=":scope > .st-quote" data-8b-fixed="3">
          <figure className="st-quote">
            <blockquote>
              <p className="m-text-5" data-8b-motion="ember" data-8b-split="words">“We came for the galbi and stayed for the fried rice they make in the last of the fat. Best birthday dinner I have had in this city.”</p>
            </blockquote>
            <figcaption className="m-text-7">
              <strong>Hana Kim</strong>
              <span>Birthday, a table of eight in the coal room</span>
            </figcaption>
          </figure>
          <figure className="st-quote">
            <blockquote>
              <p className="m-text-5" data-8b-motion="ember" data-8b-split="words">“Nobody hovered. They lit the coals, turned the first round, and then let us get on with it until one in the morning.”</p>
            </blockquote>
            <figcaption className="m-text-7">
              <strong>Tom Avery</strong>
              <span>A Friday at the soju bar</span>
            </figcaption>
          </figure>
          <figure className="st-quote">
            <blockquote>
              <p className="m-text-5" data-8b-motion="ember" data-8b-split="words">“I ordered the aged sirloin twice. The butcher told me why it tastes like that, then sent over a stew we never asked for.”</p>
            </blockquote>
            <figcaption className="m-text-7">
              <strong>Priya Shah</strong>
              <span>Two stools at the ageing counter</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
