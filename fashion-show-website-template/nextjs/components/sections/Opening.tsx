/** opening: white first sheet with the giant wordmark, strands and a cycling photo slot, then a black wall of nine looks (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="opening__sheet">
        <div className="opening__grid">
          <ul className="opening__strands m-text-4" data-8b-items="">
            <li>Runway shows</li>
            <li>Open showrooms</li>
            <li>Talks and fittings</li>
            <li>Graduate Friday</li>
            <li>Night market on the quay</li>
          </ul>
          <div className="opening__slot" data-8b-items="">
            <img fetchPriority="high" src="https://images.unsplash.com/photo-1733322991133-2de13aa12c57?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cnVud2F5JTIwbW9kZWwlMjBmYXNoaW9uJTIwc2hvd3xlbnwxfDF8fHwxNzkxNDcxMDUxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60" width="800" height="1200" alt="Model in a red gown walking away down the runway" />
            {" "}
            <img src="https://images.unsplash.com/photo-1762430815576-6b69de7a1f5f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cnVud2F5JTIwbW9kZWwlMjBmYXNoaW9uJTIwc2hvd3xlbnwxfDF8fHwxNzkxNDcxMDUxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60" width="800" height="1200" alt="Model in a floral dress walking past the front row" />
            {" "}
            <img src="https://images.unsplash.com/photo-1733322986999-2ce54a7c6d0d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cnVud2F5JTIwbW9kZWwlMjBmYXNoaW9uJTIwc2hvd3xlbnwxfDF8fHwxNzkxNDcxMDUxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60" width="800" height="1200" alt="Model trailing an orange chiffon gown down the runway" />
            {" "}
            <img src="https://images.unsplash.com/photo-1733322992126-878b7d232502?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cnVud2F5JTIwbW9kZWwlMjBmYXNoaW9uJTIwc2hvd3xlbnwxfDF8fHwxNzkxNDcxMDUxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60" width="800" height="1200" alt="Model in a long fur coat walking away from the camera" />
          </div>
          <div className="opening__lead">
            <p className="m-text-6">Seven days of shows in the silos, warehouses and piers of the Maas. Every runway keeps half its front row for the public.</p>
            <div className="opening__actions">
              <a className="m-btn" href="#passes">
                <span className="m-btn__label">Get a pass</span>
              </a>
              {" "}
              <a className="m-link" href="#runway">See the shows</a>
            </div>
          </div>
          <div className="opening__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <p className="opening__date m-text-4">8–14 March 2027 · Rotterdam</p>
        </div>
        <h1 className="opening__mark m-text-2"><span className="opening__word">Kade</span> <span className="opening__word">Week</span></h1>
      </div>
      <div className="opening__wall" data-ground="dark">
        <div className="opening__cols">
          <div className="opening__col">
            <img src="https://images.unsplash.com/photo-1727341557146-4abab94d0812?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZmFzaGlvbiUyMGVkaXRvcmlhbCUyMHBvcnRyYWl0JTIwc3R1ZGlvfGVufDF8MXx8fDE3OTE0NzEwNTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Model holding a black coat up over her face against a red wall" />
            {" "}
            <img src="https://images.unsplash.com/photo-1547069553-12f23c839aaa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c3RyZWV0JTIwc3R5bGUlMjBmYXNoaW9uJTIwY2l0eXxlbnwxfDF8fHwxNzkxMzIxODAxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Woman in a lime sweater with red hair on a city street" />
            {" "}
            <img src="https://images.unsplash.com/photo-1788709443280-01922803902e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MzR8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Model in an orange print lounging on a green velvet sofa" />
          </div>
          <div className="opening__col">
            <img src="https://images.unsplash.com/photo-1727341557531-343cd4364501?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mjh8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Model in black with her hand in her hair before a red backdrop" />
            {" "}
            <img src="https://images.unsplash.com/photo-1779398741117-656b702b8539?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjR8fHN0cmVldCUyMHN0eWxlJTIwZmFzaGlvbiUyMGNpdHl8ZW58MXwxfHx8MTc5MTMyMTgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Woman in sunglasses and a white shirt on a street, in black and white" />
            {" "}
            <img src="https://images.unsplash.com/photo-1786632482411-f9a4ab9536dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mzh8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Model in a denim jacket covered in mirror tiles and studs" />
          </div>
          <div className="opening__col">
            <img src="https://images.unsplash.com/photo-1702286259147-0975f0e571af?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mjl8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Model in a red dress and a black jacket" />
            {" "}
            <img src="https://images.unsplash.com/photo-1731598463111-05e7df3d84d5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjF8fHN0cmVldCUyMHN0eWxlJTIwZmFzaGlvbiUyMGNpdHl8ZW58MXwxfHx8MTc5MTMyMTgwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Man in a lilac shirt and black shorts by an iron railing" />
            {" "}
            <img src="https://images.unsplash.com/photo-1684598273405-a228a231c66f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGZhc2hpb24lMjBlZGl0b3JpYWwlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDcxMDUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="800" height="1000" loading="lazy" alt="Model in black seated on a stool, in black and white" />
          </div>
        </div>
        <div className="opening__copy">
          <h2 className="m-text-3">The city walks first.</h2>
          <div>
            <p className="m-text">Forty-one shows over seven days, staged where Rotterdam still works: a grain silo, a ropewalk, a cold store, the underside of a bridge and an open quay among the cranes.</p>
            {" "}
            <a className="m-link" href="#venues">Walk the venues</a>
          </div>
        </div>
      </div>
      <div className="lip" data-8b-motion="lip" aria-hidden="true" />
    </section>
  );
}
