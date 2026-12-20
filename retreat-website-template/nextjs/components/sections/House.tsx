/** house: asymmetric grid of three photos, a short intro and three house rules */
export default function House() {
  return (
    <section id="house" className="house" data-8b-section="house">
      <figure className="house__photo house__photo--hall" data-8b-motion="drift">
        <img src="https://images.unsplash.com/photo-1624542316132-da49c1000e67?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWVkaXRhdGlvbiUyMGhhbGwlMjBpbnRlcmlvciUyMHdvb2QlMjBtaW5pbWFsfGVufDF8MHx8fDE3OTE0NjI4NTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1300&q=60" alt="A long, empty white hall with a pale wooden floor, one low bench and a tall window of narrow panes at the far end" width="1600" height="1067" loading="lazy" />
      </figure>
      <div className="house__intro" data-8b-motion="settle" data-8b-enter="86%" data-8b-items="">
        <h2 className="m-text-4">A plain house, a long hall and the water at the door.</h2>
        <p className="m-text">The house was a shepherd's farm until 1971. We kept the stone, lined the hall in lime and larch and cut one long window towards the tarn. There is no television, no shop and no hurry.</p>
      </div>
      <figure className="house__photo house__photo--window" data-8b-motion="drift">
        <img src="https://images.unsplash.com/photo-1728895128643-7a100974aa0e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWluaW1hbCUyMHRpbWJlciUyMGhvdXNlJTIwZ2xhc3MlMjB3YWxsJTIwZm9yZXN0fGVufDF8MHx8fDE3OTE0NjI3OTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A dark room with a wide window onto bright green woodland" width="1600" height="1067" loading="lazy" />
      </figure>
      <div className="house__rules">
        <span className="m-rule" data-8b-motion="line" aria-hidden="true" data-8b-enter="90%" />
        {" "}
        <h3 className="m-text-2">Three house rules</h3>
        <ol className="house__list" data-8b-items="">
          <li className="m-text">Silence from the evening sitting until after lunch.</li>
          <li className="m-text">One bowl at every meal, washed by you.</li>
          <li className="m-text">Phones sleep in the box by the door.</li>
        </ol>
        {" "}
        <a className="m-link" href="#rooms">See the rooms</a>
      </div>
      <figure className="house__photo house__photo--steps" data-8b-motion="open" data-8b-enter="85%">
        <img src="https://images.unsplash.com/photo-1774793846650-546dd011b5bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3RvbmUlMjBwYXRoJTIwZm9yZXN0JTIwbW9zc3xlbnwxfDB8fHwxNzkxNDYyODY1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" alt="Old stone steps under thick moss, climbing a wooded slope" width="1600" height="1067" loading="lazy" />
      </figure>
    </section>
  );
}
