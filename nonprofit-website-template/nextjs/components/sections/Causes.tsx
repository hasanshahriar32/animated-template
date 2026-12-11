/** causes: "Six ways to spend an hour": six tall cause cards in a stepped skyline, each with a photo, name and line */
export default function Causes() {
  return (
    <section id="causes" data-8b-section="causes">
      <div className="wrap">
        <div className="causes__head">
          <h2 className="m-text-2">Six ways to spend an hour</h2>
          <p className="m-text-7">Every group on Spare Hour works on one of six things the city keeps asking for. Pick the one that sounds like you, or try them all in a month.</p>
        </div>
        <ul className="causes__row" data-8b-items=":scope > li" data-8b-motion="skyline" data-8b-enter="86%">
          <li className="m-tab cause cause--food">
            <div className="cause__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1615897570286-da936a5dfb81?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Zm9vZCUyMGJhbmslMjB2b2x1bnRlZXJzJTIwcGFja2luZ3xlbnwxfDB8fHwxNzkxNDU1NDAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" width="5319" height="3351" alt="A volunteer stocking jars on the shelves of a community larder" style={{ objectPosition: "30% 50%" }} />
            </div>
            <div className="cause__text">
              <h3 className="m-text-3">Food</h3>
              <p className="m-text-4">Larders, community fridges and Saturday lunches.</p>
            </div>
          </li>
          <li className="m-tab-2 cause cause--gardens">
            <div className="cause__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1788538812851-9aacd4189fa8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y29tbXVuaXR5JTIwZ2FyZGVuJTIwdm9sdW50ZWVyc3xlbnwxfDB8fHwxNzkxNDU1NDAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=480&amp;q=60" width="3684" height="2590" alt="Two volunteers tending raised vegetable beds" style={{ objectPosition: "70% 50%" }} />
            </div>
            <div className="cause__text">
              <h3 className="m-text-3">Gardens</h3>
              <p className="m-text-4">Raised beds, orchards and green corners of the estates.</p>
            </div>
          </li>
          <li className="m-tab-3 cause cause--reading">
            <div className="cause__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1714646793149-189cc073b387?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YWR1bHQlMjByZWFkaW5nJTIwYm9vayUyMHdpdGglMjBjaGlsZHxlbnwxfDB8fHwxNzkxNDU1NDAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=540&amp;q=60" width="3840" height="2160" alt="A man reading a picture book with a young girl" style={{ objectPosition: "45% 50%" }} />
            </div>
            <div className="cause__text">
              <h3 className="m-text-3">Reading</h3>
              <p className="m-text-4">After-school reading and English over coffee.</p>
            </div>
          </li>
          <li className="m-tab-3 cause cause--company">
            <div className="cause__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1685608626291-820fce4508aa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZWxkZXJseSUyMHdvbWFuJTIwdGVhJTIwY3VwJTIwY29udmVyc2F0aW9ufGVufDF8MHx8fDE3OTE0NTU0MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" width="8256" height="5504" alt="An older woman smiling over a cup of tea" style={{ objectPosition: "62% 50%" }} />
            </div>
            <div className="cause__text">
              <h3 className="m-text-3">Company</h3>
              <p className="m-text-4">Tea tables, phone calls and walks with older neighbours.</p>
            </div>
          </li>
          <li className="m-tab cause cause--repairs">
            <div className="cause__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1673870861138-3d7b92d8b619?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmVwYWlyaW5nJTIwYmljeWNsZSUyMHdvcmtzaG9wJTIwaGFuZHN8ZW58MXwwfHx8MTc5MTQ1NTQwNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" width="5630" height="3753" alt="A volunteer adjusting a bicycle on a repair stand" style={{ objectPosition: "60% 50%" }} />
            </div>
            <div className="cause__text">
              <h3 className="m-text-3">Repairs</h3>
              <p className="m-text-4">Repair nights for bikes, kettles, lamps and jackets.</p>
            </div>
          </li>
          <li className="m-tab-2 cause cause--river">
            <div className="cause__photo">
              <img loading="lazy" src="https://images.unsplash.com/photo-1758599668299-beebedfabf7b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bGl0dGVyJTIwcGlja2luZyUyMGNsZWFudXAlMjB2b2x1bnRlZXJzfGVufDF8MHx8fDE3OTE0NTU0MDV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" width="3840" height="2160" alt="A smiling volunteer holding a bag of litter in a park" style={{ objectPosition: "72% 40%" }} />
            </div>
            <div className="cause__text">
              <h3 className="m-text-3">River</h3>
              <p className="m-text-4">Clean-ups along the Clyde, the Kelvin and the canal.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
