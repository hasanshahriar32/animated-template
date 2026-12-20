/** manifesto: four rules replace each other letter by letter on a held black stage (animation: scene:manifesto) */
export default function Manifesto() {
  return (
    <section id="manifesto" data-8b-section="manifesto" data-ground="dark">
      <div className="manifesto__track">
        <div className="manifesto__stage">
          <h2 className="manifesto__title m-text-4">Four rules the week keeps</h2>
          <ol className="manifesto__lines" data-8b-items="">
            <li className="manifesto__line m-text-3" data-8b-split="chars">Shown on the quay.</li>
            <li className="manifesto__line m-text-3" data-8b-split="chars">Sold to the street.</li>
            <li className="manifesto__line m-text-3" data-8b-split="chars">Made in the city.</li>
            <li className="manifesto__line m-text-3" data-8b-split="chars">Open to everyone.</li>
          </ol>
          <p className="manifesto__foot m-text">Kade Week is run by a foundation of twelve Rotterdam ateliers. Tickets pay for the venues; the designers show for free.</p>
        </div>
      </div>
      <div className="lip" data-8b-motion="lip" aria-hidden="true" />
    </section>
  );
}
