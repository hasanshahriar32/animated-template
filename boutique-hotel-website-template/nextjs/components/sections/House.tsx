/** house: a history of the building as three dated photos with captions, then two paragraphs */
export default function House() {
  return (
    <section id="house" className="house" data-8b-section="house">
      <h2 className="m-text-2 house__title" data-8b-motion="tide" data-8b-split="lines">A customs house of 1908</h2>
      <p className="m-text-3 house__statement">For sixty years the Dogana weighed salt, wine and almonds at the end of the mole. We kept its vaults, its ledger shelves and the iron rings in the wall, and opened eleven rooms above them.</p>
      <div className="house__ledger" data-8b-items=":scope > figure" data-8b-fixed="3">
        <figure className="house__entry">
          <div className="ph" data-8b-motion="aperture drift">
            <div className="ph__in">
              <img src="https://images.unsplash.com/photo-1771454174712-d2c0cfb78244?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8b2xkJTIwc3RvbmUlMjBidWlsZGluZyUyMGhhcmJvdXIlMjB3YXRlcmZyb250fGVufDF8MHx8fDE3OTEzODEzMjl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" alt="Stone houses with tall chimneys on the harbour wall, boats moored in calm blue water" width="1600" height="1067" loading="lazy" />
            </div>
          </div>
          <figcaption className="m-text-4">1908 · Built at the end of the mole to weigh what the boats carried</figcaption>
        </figure>
        <figure className="house__entry">
          <div className="ph" data-8b-motion="aperture">
            <div className="ph__in">
              <img src="https://images.unsplash.com/photo-1790090511965-736351a10ef8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dGVycmFjb3R0YSUyMGJlZHJvb20lMjBtZWRpdGVycmFuZWFufGVufDF8MHx8fDE3OTEzODEyNDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" alt="The vaulted ground floor: two arched wooden doors in a plastered stone wall, terracotta tiles, a patch of sun" width="1600" height="1067" loading="lazy" />
            </div>
          </div>
          <figcaption className="m-text-4">1961 · Closed when the lorries took the coast road</figcaption>
        </figure>
        <figure className="house__entry">
          <div className="ph" data-8b-motion="aperture">
            <div className="ph__in">
              <img src="https://images.unsplash.com/photo-1638456687252-e10829f12343?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YmVkcm9vbSUyMHRlcnJhY290dGElMjBmbG9vcnxlbnwxfDB8fHwxNzkxMzgxMjkyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A small barred window in a lime-plastered wall beside a terracotta parapet in low sun" width="1600" height="1186" loading="lazy" />
            </div>
          </div>
          <figcaption className="m-text-4">2019 · Restored by masons from the town in lime and old roof tiles</figcaption>
        </figure>
      </div>
      <div className="house__body m-text">
        <p>The walls are ninety centimetres thick, which is why the rooms stay cool in August without machines. The floors are the terracotta tiles of the original roof, turned over and laid again.</p>
        <p>The ledger shelves on the ground floor now hold the books guests leave behind, and the old weighing tower is the one suite. Everything else is linen, lime and the light off the water.</p>
      </div>
    </section>
  );
}
