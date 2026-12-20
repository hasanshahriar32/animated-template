/** around: one large sentence about the walk out of the door with four small photos inside it, then the address and a directions link (animation: scene:around) */
export default function Around() {
  return (
    <section id="around" data-8b-section="around" aria-labelledby="around-title">
      <h2 className="around__title m-text-2" id="around-title">Out the door in Ancoats</h2>
      <p className="around__walk m-text-4">Two minutes to <span className="around__pill"><img src="https://images.unsplash.com/photo-1600890817509-36067989440b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2FuYWwlMjBicmljayUyMHdhcmVob3VzZXxlbnwxfDF8fHwxNzkxNDYyNTQ0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" alt="" width="2448" height="3264" loading="lazy" /></span> the canal towpath for walking calls, three to <span className="around__pill"><img src="https://images.unsplash.com/photo-1665060221614-0eb1425bb78e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YnJpY2slMjBzdHJlZXQlMjBjYWZlJTIwdGFibGVzfGVufDF8MXx8fDE3OTE0NjI3NjJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" alt="" width="4000" height="6000" loading="lazy" /></span> Cutting Room Square for a lunch that isn’t a sandwich, six to <span className="around__pill"><img src="https://images.unsplash.com/photo-1646259657748-8dbd31c1a7c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dHJhaW4lMjBzdGF0aW9uJTIwcGxhdGZvcm0lMjBjaXR5fGVufDF8MXx8fDE3OTE0NjI3NjR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" alt="" width="3942" height="4927" loading="lazy" /></span> Piccadilly for the train home, and eight to <span className="around__pill"><img src="https://images.unsplash.com/photo-1580927942227-c7748860b1b0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YnJpY2slMjBzdHJlZXQlMjBjYWZlJTIwdGFibGVzfGVufDF8MXx8fDE3OTE0NjI3NjJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" alt="" width="4079" height="6118" loading="lazy" /></span> the Northern Quarter for whatever happens after six.</p>
      <div className="around__foot">
        <p className="m-text">Mezzo, 1 Example Street, Ancoats, Manchester M4 0ZZ</p>
        {" "}
        <a data-8b-placeholder="map" className="m-link" href="https://www.google.com/maps/search/?api=1&amp;query=Ancoats+Manchester">Get directions</a>
      </div>
    </section>
  );
}
