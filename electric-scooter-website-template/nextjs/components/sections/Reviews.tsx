/** reviews: six rider quotes with a portrait, a first name, the model and the district (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="wrap sec" data-8b-section="reviews" aria-labelledby="rv-title">
      <div className="rv-head">
        <h2 className="m-text-3" id="rv-title">What riders hear instead</h2>
        <p className="m-text-6">Twelve thousand riders across London. Six of them, in their own words.</p>
      </div>
      <ul className="rv-wall" data-8b-items=":scope > .rv-card" data-8b-fixed="6">
        <li className="rv-card m-surface">
          <blockquote>“I used to arrive at work smelling of the bus. Now I just arrive early.”</blockquote>
          <p className="rv-who">
            <img src="https://images.unsplash.com/photo-1749700332031-cf99864959ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGhlYWRzaG90JTIwc21pbGluZyUyMHdvbWFufGVufDF8MXx8fDE3OTE0NDYzMTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Priya" width="92" height="92" loading="lazy" />
            <span>
              <span className="m-text-4">Priya</span>
              <br />
              <span className="m-text-6">H1 Classic, Hackney</span>
            </span>
          </p>
        </li>
        <li className="rv-card m-surface">
          <blockquote>“My neighbours didn't notice I'd bought it for a month. That is the whole point.”</blockquote>
          <p className="rv-who">
            <img src="https://images.unsplash.com/photo-1770058428154-9eee8a6a1fbb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjZ8fGhlYWRzaG90JTIwc21pbGluZyUyMHdvbWFufGVufDF8MXx8fDE3OTE0NDYzMTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Helen" width="92" height="92" loading="lazy" />
            <span>
              <span className="m-text-4">Helen</span>
              <br />
              <span className="m-text-6">H2 Panther, Walthamstow</span>
            </span>
          </p>
        </li>
        <li className="rv-card m-surface">
          <blockquote>“Carrying the battery up three floors is easier than finding a parking space.”</blockquote>
          <p className="rv-who">
            <img src="https://images.unsplash.com/photo-1777827839146-d634aee2c991?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cG9ydHJhaXQlMjBzbWlsaW5nJTIwbWFuJTIwb3V0ZG9vcnxlbnwxfDJ8fHwxNzkxNDQ2MzA5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Arjun" width="92" height="92" loading="lazy" />
            <span>
              <span className="m-text-4">Arjun</span>
              <br />
              <span className="m-text-6">H1 Classic, Peckham</span>
            </span>
          </p>
        </li>
        <li className="rv-card m-surface">
          <blockquote>“The mechanic came to the office car park. I didn't even miss a meeting.”</blockquote>
          <p className="rv-who">
            <img src="https://images.unsplash.com/photo-1668752741330-8adc5cef7485?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjJ8fGhlYWRzaG90JTIwc21pbGluZyUyMHdvbWFufGVufDF8MXx8fDE3OTE0NDYzMTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Ama" width="92" height="92" loading="lazy" />
            <span>
              <span className="m-text-4">Ama</span>
              <br />
              <span className="m-text-6">H3 Courier, Brixton</span>
            </span>
          </p>
        </li>
        <li className="rv-card m-surface">
          <blockquote>“Mustard. Everybody asks about it, and nobody hears me coming.”</blockquote>
          <p className="rv-who">
            <img src="https://images.unsplash.com/photo-1637364696052-d75a6cb8f766?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fHNtaWxpbmclMjBwZXJzb24lMjBwb3J0cmFpdCUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfDF8fHwxNzkxNDQ2MzIzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Tom" width="92" height="92" loading="lazy" />
            <span>
              <span className="m-text-4">Tom</span>
              <br />
              <span className="m-text-6">H1 Classic, Islington</span>
            </span>
          </p>
        </li>
        <li className="rv-card m-surface">
          <blockquote>“Two years, two services at my door and not one petrol station.”</blockquote>
          <p className="rv-who">
            <img src="https://images.unsplash.com/photo-1761963108315-739eb365d446?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjB5b3VuZyUyMG1hbiUyMGdsYXNzZXN8ZW58MXwyfHx8MTc5MTQ0NjMxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="Wei" width="92" height="92" loading="lazy" />
            <span>
              <span className="m-text-4">Wei</span>
              <br />
              <span className="m-text-6">H2 Panther, Stratford</span>
            </span>
          </p>
        </li>
      </ul>
    </section>
  );
}
