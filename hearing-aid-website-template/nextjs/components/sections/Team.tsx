import type { CSSProperties } from 'react';

/** team: list of four audiologists with name, role, one line of text and a small portrait */
export default function Team() {
  return (
    <section id="team" data-8b-section="team">
      <div className="tm__head">
        <h2 className="m-text-3 tm__title" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>Audiologists, not salespeople.</h2>
        <p className="m-text-4 tm__lead">Four clinicians, all registered with the Health and Care Professions Council. The one you meet first stays with you.</p>
      </div>
      <ul className="tm__list" data-8b-items="">
        <li className="tm__person">
          <h3 className="m-text-8 tm__name" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>Isla Mackenzie</h3>
          <div className="tm__meta">
            <p className="m-text-5 tm__role">Clinical lead</p>
            <p className="m-text">Twenty years in NHS audiology before she opened Earshot. Complex losses and tinnitus.</p>
          </div>
          <div className="m-frame tm__photo" data-8b-motion="open">
            <img src="https://images.unsplash.com/photo-1631377307475-9acfa929b062?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cG9ydHJhaXQlMjBzbWlsaW5nJTIwd29tYW4lMjBwcm9mZXNzaW9uYWx8ZW58MXwxfHx8MTc5MTQ2NzI0M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="Portrait of Isla Mackenzie" width="1600" height="2400" loading="lazy" />
          </div>
        </li>
        <li className="tm__person">
          <h3 className="m-text-8 tm__name" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>Ruth Okafor</h3>
          <div className="tm__meta">
            <p className="m-text-5 tm__role">Audiologist</p>
            <p className="m-text">Fits every make we stock and knows each one's quirks. Runs the Saturday clinic.</p>
          </div>
          <div className="m-frame tm__photo" data-8b-motion="open">
            <img src="https://images.unsplash.com/photo-1763259405177-0121bf79da0d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjB8fHBvcnRyYWl0JTIwc21pbGluZyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8MXx8fDE3OTE0NjcyNDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="Portrait of Ruth Okafor" width="1600" height="2400" loading="lazy" />
          </div>
        </li>
        <li className="tm__person">
          <h3 className="m-text-8 tm__name" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>Tomas Reid</h3>
          <div className="tm__meta">
            <p className="m-text-5 tm__role">Tinnitus clinic</p>
            <p className="m-text">Plays fiddle in a ceilidh band, which helps when patients tell him the music has gone flat.</p>
          </div>
          <div className="m-frame tm__photo" data-8b-motion="open">
            <img src="https://images.unsplash.com/photo-1649705433263-5c80d699b5f5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjBtYW4lMjBzbWlsaW5nJTIwZ2xhc3Nlc3xlbnwxfDF8fHwxNzkxNDY3MjQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="Portrait of Tomas Reid" width="1600" height="2100" loading="lazy" />
          </div>
        </li>
        <li className="tm__person">
          <h3 className="m-text-8 tm__name" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>Ewan Gallagher</h3>
          <div className="tm__meta">
            <p className="m-text-5 tm__role">Home visits</p>
            <p className="m-text">Takes the test kit to homes and care homes across the city, and takes the offer of tea seriously.</p>
          </div>
          <div className="m-frame tm__photo" data-8b-motion="open">
            <img src="https://images.unsplash.com/photo-1755519024555-a660fefc8dc3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9ydHJhaXQlMjBtYW4lMjBzbWlsaW5nJTIwZ2xhc3Nlc3xlbnwxfDF8fHwxNzkxNDY3MjQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="Portrait of Ewan Gallagher" width="1600" height="2400" loading="lazy" />
          </div>
        </li>
      </ul>
    </section>
  );
}
