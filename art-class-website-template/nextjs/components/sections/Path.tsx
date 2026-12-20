/** path: a year in four large words (Strokes, Letters, Words, Pages), each with a hairline and a term line (animation: scene:path-pressure) */
export default function Path() {
  return (
    <section id="path" data-8b-section="path" aria-labelledby="path-title">
      <h2 className="m-text-2" id="path-title">A year at the table</h2>
      <p className="pt-intro m-text">Four terms, each built on the strokes of the last. You can join in any term; your tutor fills the gaps at the table.</p>
      <ol className="pt-list" data-8b-items="">
        <li className="pt-item">
          <span className="pt-word m-text-2" data-8b-motion="press" data-8b-enter="70% toggle">Strokes</span>
          {" "}
          <span className="pt-rule l-rule" aria-hidden="true" data-8b-motion="stroke" data-8b-enter="33% toggle" />
          {" "}
          <p className="pt-line m-text"><span className="pt-term m-text-3">autumn term</span>Straights, curves and arches, again and again, until your hand stops shaking.</p>
        </li>
        <li className="pt-item">
          <span className="pt-word m-text-2" data-8b-motion="press" data-8b-enter="70% toggle">Letters</span>
          {" "}
          <span className="pt-rule l-rule" aria-hidden="true" data-8b-motion="stroke" data-8b-enter="33% toggle" />
          {" "}
          <p className="pt-line m-text"><span className="pt-term m-text-3">winter term</span>The alphabet of one hand, each letter built from strokes you already own.</p>
        </li>
        <li className="pt-item">
          <span className="pt-word m-text-2" data-8b-motion="press" data-8b-enter="70% toggle">Words</span>
          {" "}
          <span className="pt-rule l-rule" aria-hidden="true" data-8b-motion="stroke" data-8b-enter="33% toggle" />
          {" "}
          <p className="pt-line m-text"><span className="pt-term m-text-3">spring term</span>Spacing, rhythm and the white between the letters, which matters as much as the black.</p>
        </li>
        <li className="pt-item">
          <span className="pt-word m-text-2" data-8b-motion="press" data-8b-enter="70% toggle">Pages</span>
          {" "}
          <span className="pt-rule l-rule" aria-hidden="true" data-8b-motion="stroke" data-8b-enter="33% toggle" />
          {" "}
          <p className="pt-line m-text"><span className="pt-term m-text-3">summer term</span>Layout, one finished piece and a frame for the end-of-year show in June.</p>
        </li>
      </ol>
    </section>
  );
}
