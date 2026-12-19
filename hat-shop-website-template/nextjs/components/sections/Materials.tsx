/** materials: three rows, each with a swatch photo, a big woven word and a short paragraph (felt, straw, wool) */
export default function Materials() {
  return (
    <section id="materials" data-8b-section="materials">
      <div className="l-wrap">
        <h2 className="m-weave mt-title" data-8b-motion="weave" data-8b-enter="86%">
          <span className="m-weave__line"><span className="m-weave__big">felt, straw</span> <span className="m-weave__small">and wool, chosen for</span></span>
          {" "}
          <span className="m-weave__line"><span className="m-weave__small">a city where</span> <span className="m-weave__big">it drizzles</span></span>
        </h2>
        <ul className="mt-list" data-8b-items="">
          <li className="mt-row">
            <figure className="m-card mt-swatch" data-8b-motion="rise" data-8b-enter="86%">
              <img src="https://images.unsplash.com/photo-1675503855766-cdf53a0ee24b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGZlbHQlMjBmYWJyaWMlMjB0ZXh0dXJlfGVufDF8MHx8fDE3OTE3MzYwNjB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60" alt="Close-up of deep green felt" width="1600" height="1200" loading="lazy" />
            </figure>
            <h3 className="m-weave mt-word" data-8b-motion="weave" data-8b-enter="86%">
              <span className="m-weave__line"><span className="m-weave__big">felt</span> <span className="m-weave__small">sheds the sirimiri and keeps its line</span></span>
            </h3>
            <p className="m-text mt-text">Rabbit and beaver fur felt, brushed and stiffened by hand. Drizzle beads and rolls off, and a wet felt dries on its crown overnight.</p>
          </li>
          <li className="mt-row">
            <figure className="m-card-2 mt-swatch" data-8b-motion="rise" data-8b-enter="86%">
              <img src="https://images.unsplash.com/photo-1777332546255-818d0cc8aff9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3RyYXclMjB3ZWF2ZSUyMHRleHR1cmV8ZW58MXwwfHx8MTc5MTczNjA2NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Close-up of a tight natural straw weave" width="1600" height="1067" loading="lazy" />
            </figure>
            <h3 className="m-weave mt-word" data-8b-motion="weave" data-8b-enter="86%">
              <span className="m-weave__line"><span className="m-weave__big">straw</span> <span className="m-weave__small">for August and the fiestas</span></span>
            </h3>
            <p className="m-text mt-text">Toquilla straw woven in Ecuador and sennit braided in Italy, blocked here. Light, cool, and it springs back after being sat on, once.</p>
          </li>
          <li className="mt-row">
            <figure className="m-card mt-swatch" data-8b-motion="rise" data-8b-enter="86%">
              <img src="https://images.unsplash.com/photo-1597736091383-084fa1b69a6a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d29vbCUyMHlhcm4lMjBrbml0dGluZ3xlbnwxfDB8fHwxNzkxNzM2MDY5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Hands knitting blue and white wool on two needles" width="1600" height="1063" loading="lazy" />
            </figure>
            <h3 className="m-weave mt-word" data-8b-motion="weave" data-8b-enter="86%">
              <span className="m-weave__line"><span className="m-weave__big">wool</span> <span className="m-weave__small">knitted, fulled and pressed into a txapela</span></span>
            </h3>
            <p className="m-text mt-text">Merino from Navarre, knitted in a circle and shrunk in hot water until it is dense enough to hold its shape through a wet winter.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
