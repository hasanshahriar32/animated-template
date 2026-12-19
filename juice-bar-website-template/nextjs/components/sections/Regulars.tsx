/** regulars: four short customer quotes, staggered left and right */
export default function Regulars() {
  return (
    <section id="regulars" className="x-wrap" data-8b-section="regulars">
      <span className="q-drop" aria-hidden="true" data-8b-motion="drip">
        <span className="m-drop" />
      </span>
      {" "}
      <span className="q-drop q-drop--2" aria-hidden="true" data-8b-motion="drip">
        <span className="m-drop" />
      </span>
      {" "}
      <h2 className="m-text-2" data-8b-motion="ink">Said at the counter</h2>
      <div className="q-list" data-8b-items="">
        <figure className="q-item">
          <blockquote className="m-text-6" data-8b-motion="ink">I come in for the green one and leave with the green one. Nine choices and I have never needed a tenth.</blockquote>
          <figcaption className="m-text-3">Ailsa, Easter Road — No. 01 most mornings</figcaption>
        </figure>
        <figure className="q-item">
          <blockquote className="m-text-6" data-8b-motion="ink">They told me the blood oranges were finished for the year. Nobody has ever been that honest with me about fruit.</blockquote>
          <figcaption className="m-text-3">Tom, Pilrig — waiting for December</figcaption>
        </figure>
        <figure className="q-item">
          <blockquote className="m-text-6" data-8b-motion="ink">My crate is on the step at eight on a Monday, before the coffee is.</blockquote>
          <figcaption className="m-text-3">Priya, Bonnington — twelve bottles a week</figcaption>
        </figure>
        <figure className="q-item">
          <blockquote className="m-text-6" data-8b-motion="ink">The one with black pepper made me a morning person, which I resent.</blockquote>
          <figcaption className="m-text-3">Callum, Abbeyhill — No. 07</figcaption>
        </figure>
      </div>
    </section>
  );
}
