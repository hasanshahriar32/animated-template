/** testimonials: a pinned chat thread of five student sayings, each a face, a line in the language and its English meaning (demo: Spanish, Italian, French, Portuguese, German) (animation: scene:overheard-thread) */
export default function Overheard() {
  return (
    <section id="overheard" data-8b-section="testimonials" aria-labelledby="overheard-title">
      <div className="oh-stage">
        <div className="wrap oh-grid">
          <div className="oh-head">
            <h2 className="m-text-3" id="overheard-title">Overheard at Saylo</h2>
            <p className="m-text-7">Things our students said out loud, in the language they were learning, and what they meant by them.</p>
          </div>
          <div className="oh-window">
            <ol className="oh-thread" data-8b-items=":scope > .oh-line" data-8b-fixed="5">
              <li className="oh-line">
                <div className="oh-face">
                  <img src="https://images.unsplash.com/photo-1713546232252-2d77e979ba40?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d29tYW4lMjBwb3J0cmFpdCUyMHBpbmslMjBiYWNrZHJvcCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQxMzg3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=80&amp;q=60" alt="Hannah" width="5464" height="8192" loading="lazy" />
                </div>
                <figure className="oh-bubble">
                  <blockquote>
                    <p className="m-text-6 oh-said" lang="es">¿Me pones un café con leche y la cuenta, por favor?</p>
                  </blockquote>
                  <figcaption>
                    <p className="m-text-7">“Could I have a milky coffee and the bill, please?”</p>
                    <p className="m-text-4 oh-who">Hannah, Spanish, third week</p>
                  </figcaption>
                </figure>
              </li>
              <li className="oh-line">
                <div className="oh-face">
                  <img src="https://images.unsplash.com/photo-1634550490038-f36b1368a2c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fG1hbiUyMHBvcnRyYWl0JTIwcGxhaW4lMjBiYWNrZHJvcCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQxMzg3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Tom" width="5304" height="7952" loading="lazy" />
                </div>
                <figure className="oh-bubble">
                  <blockquote>
                    <p className="m-text-6 oh-said" lang="it">Non sono d’accordo: il finale era perfetto.</p>
                  </blockquote>
                  <figcaption>
                    <p className="m-text-7">“I disagree: the ending was perfect.”</p>
                    <p className="m-text-4 oh-who">Tom, Italian, after film night</p>
                  </figcaption>
                </figure>
              </li>
              <li className="oh-line">
                <div className="oh-face">
                  <img src="https://images.unsplash.com/photo-1577920258906-447dc0ea0713?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjBwb3J0cmFpdCUyMHBpbmslMjBiYWNrZHJvcCUyMHNtaWxpbmd8ZW58MXwxfHx8MTc5MTQxMzg3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Priya" width="3024" height="4032" loading="lazy" />
                </div>
                <figure className="oh-bubble">
                  <blockquote>
                    <p className="m-text-6 oh-said" lang="fr">Ma voisine ne parle pas anglais, alors on parle français.</p>
                  </blockquote>
                  <figcaption>
                    <p className="m-text-7">“My neighbour doesn’t speak English, so we speak French.”</p>
                    <p className="m-text-4 oh-who">Priya, French, second level</p>
                  </figcaption>
                </figure>
              </li>
              <li className="oh-line">
                <div className="oh-face">
                  <img src="https://images.unsplash.com/photo-1784841399243-84f63b4f5e4a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c21pbGluZyUyMG1hbiUyMHBvcnRyYWl0JTIwZ3JlZW4lMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE0MTM4NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Daniel" width="4480" height="6720" loading="lazy" />
                </div>
                <figure className="oh-bubble">
                  <blockquote>
                    <p className="m-text-6 oh-said" lang="pt">Liguei à minha avó e falámos uma hora inteira.</p>
                  </blockquote>
                  <figcaption>
                    <p className="m-text-7">“I rang my grandmother and we talked for a whole hour.”</p>
                    <p className="m-text-4 oh-who">Daniel, Portuguese, third level</p>
                  </figcaption>
                </figure>
              </li>
              <li className="oh-line">
                <div className="oh-face">
                  <img src="https://images.unsplash.com/photo-1790575545446-5a8cbb579270?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c3R1ZGVudCUyMGhlYWRwaG9uZXMlMjBzbWlsaW5nJTIwc3R1ZGlvJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQxMzg1N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Sam" width="2160" height="3840" loading="lazy" />
                </div>
                <figure className="oh-bubble">
                  <blockquote>
                    <p className="m-text-6 oh-said" lang="de">Heute habe ich beim Bäcker nicht auf Englisch gewechselt.</p>
                  </blockquote>
                  <figcaption>
                    <p className="m-text-7">“Today at the bakery I didn’t switch to English.”</p>
                    <p className="m-text-4 oh-who">Sam, German, sixth week</p>
                  </figcaption>
                </figure>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
