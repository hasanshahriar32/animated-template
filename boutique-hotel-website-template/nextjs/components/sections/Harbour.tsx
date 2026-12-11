/** harbour: a grid of fifteen small photos of the town around a held button; the tiles part to leave a clearing as each row passes the middle (animation: scene:harbour) */
export default function Harbour() {
  return (
    <section id="harbour" className="harbour" data-8b-section="harbour">
      <h2 className="m-text-2 harbour__title" data-8b-motion="tide" data-8b-split="lines">Around the harbour</h2>
      <p className="m-text harbour__lede">Marina di Serra is four streets deep. Everything here is ten minutes from the door, and most of it is downhill.</p>
      <div className="harbour__field">
        <div className="harbour__label">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Ask for the harbour map</span>
          </a>
        </div>
        <ul className="harbour__grid" data-8b-items=":scope > li">
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1765717790376-4e92a14899b7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZmlzaGluZyUyMG5ldHMlMjBoYXJib3VyfGVufDF8MXx8fDE3OTEzODEzNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Nets spread to dry along the quay, small boats moored beyond" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Nets on the mole</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1782178393243-22826c58ecb5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZmlzaGluZyUyMG5ldHMlMjBoYXJib3VyfGVufDF8MXx8fDE3OTEzODEzNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="The deck of a fishing boat piled with yellow nets and blue crates" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Back at half past nine</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1787767296646-8bbc96b3ef8f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGZpc2hpbmclMjBuZXRzJTIwaGFyYm91cnxlbnwxfDF8fHwxNzkxMzgxMzQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="An old fisherman in a white vest mending red nets on the pier" width="1067" height="1334" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Tonino and the red nets</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1786338342263-b080421b7326?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWVkaXRlcnJhbmVhbiUyMGFsbGV5JTIwc3RhaXJzfGVufDF8MXx8fDE3OTEzODEzNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Stone steps climbing into a dark arched passage between plastered walls" width="1067" height="1215" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Arco della Dogana</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1779720987559-96adf0484bc3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWVkaXRlcnJhbmVhbiUyMGFsbGV5JTIwc3RhaXJzfGVufDF8MXx8fDE3OTEzODEzNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A narrow stone alley of shallow steps under a clear sky" width="1067" height="1628" loading="lazy" />
              </div>
              <figcaption className="m-text-4">The hundred steps</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1759612291131-587ccee7df3d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWVkaXRlcnJhbmVhbiUyMGFsbGV5JTIwc3RhaXJzfGVufDF8MXx8fDE3OTEzODEzNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A man climbing a narrow street of orange and ochre houses" width="1067" height="1423" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Via del Forno, uphill</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1786339283115-aae9f815ac78?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bGF1bmRyeSUyMGJhbGNvbnklMjBvbGQlMjB0b3dufGVufDF8MXx8fDE3OTEzODEzNTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Washing hung from a window of a yellow stucco house" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Washing day, Via Lunga</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1787350568719-f1dfffdaf939?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bGVtb25zJTIwbWFya2V0JTIwc3RhbGx8ZW58MXwxfHx8MTc5MTM4MTM1MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Crates of cherries, peaches and melons at a street market" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Thursday market</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1648675163877-c8d12f344fc4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c21hbGwlMjBib2F0cyUyMGhhcmJvdXIlMjBhZXJpYWx8ZW58MXwxfHx8MTc5MTM4MTM1MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="The breakwater from above, white rocks in deep green water" width="1067" height="1423" loading="lazy" />
              </div>
              <figcaption className="m-text-4">The breakwater</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1685404432495-bcd43f922ace?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c21hbGwlMjBib2F0cyUyMGhhcmJvdXIlMjBhZXJpYWx8ZW58MXwxfHx8MTc5MTM4MTM1MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Rows of small wooden boats moored in the basin, seen from above" width="1067" height="1897" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Gozzi in the old basin</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1790360053417-70a375a6e4dd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3dpbW1lcnMlMjByb2NrcyUyMHNlYXxlbnwxfDF8fHwxNzkxMzgxMzUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A yellow umbrella and two chairs on a small rock in the sea" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">A rock for two</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1790360053419-89a258489723?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c3dpbW1lcnMlMjByb2NrcyUyMHNlYXxlbnwxfDF8fHwxNzkxMzgxMzUyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Swimmers in the sea below a wooded limestone cliff" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Under Monte Serra</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1772199054750-44b333ba2a66?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGZpc2hpbmclMjBuZXRzJTIwaGFyYm91cnxlbnwxfDF8fHwxNzkxMzgxMzQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A blue and orange trawler with its rigging, tied up at a weathered pier" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">The trawler quay</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1747479024713-c40bdc0abf58?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZmlzaGluZyUyMG5ldHMlMjBoYXJib3VyfGVufDF8MXx8fDE3OTEzODEzNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="A concrete landing below a green cliff, sun glittering on the water" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">The ferry landing</figcaption>
            </figure>
          </li>
          <li className="harbour__tile">
            <figure>
              <div className="harbour__ph">
                <img src="https://images.unsplash.com/photo-1786892669115-ba35f79c0b64?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZmlzaGluZyUyMG5ldHMlMjBoYXJib3VyfGVufDF8MXx8fDE3OTEzODEzNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Fishing nets and floats in plastic crates on a wooden dock" width="1067" height="1600" loading="lazy" />
              </div>
              <figcaption className="m-text-4">Floats and crates</figcaption>
            </figure>
          </li>
        </ul>
      </div>
    </section>
  );
}
