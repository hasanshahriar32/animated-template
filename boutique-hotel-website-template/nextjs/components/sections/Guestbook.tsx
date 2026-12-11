/** guestbook: one huge guest-book sentence that closes up from its two halves, with the guests' names (animation: scene:guestbook) */
export default function Guestbook() {
  return (
    <section id="guestbook" className="guestbook" data-8b-section="guestbook">
      <figure className="guestbook__entry">
        <blockquote className="m-text-2 guestbook__quote">
          <p><span className="guestbook__line" data-8b-split="words">We came for</span> <span className="guestbook__line" data-8b-split="words">two nights and</span> <span className="guestbook__line" data-8b-split="words">stayed until</span> <span className="guestbook__line" data-8b-split="words">the figs</span> <span className="guestbook__line" data-8b-split="words">were ripe.</span></p>
        </blockquote>
        <figcaption className="guestbook__sign">
          <h2 className="m-text-4">From the guest book</h2>
          <p className="m-text-4">Ines and Marco, the tower, September</p>
        </figcaption>
      </figure>
    </section>
  );
}
