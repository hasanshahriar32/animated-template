/** departments: six rows, one per department: huge name, photo and a specialist with a short line and an email link (animation: scene:departments) */
export default function Departments() {
  return (
    <section id="departments" data-8b-section="departments">
      <div className="page-wrap">
        <div className="dept__head">
          <h2 className="dept__title m-text-2 ruled" data-8b-motion="set">
            <span className="line">Six specialists,</span>
            <span className="line">one long table</span>
          </h2>
          <p className="m-text-5">Each department has someone who has handled thousands of its kind. Ask for them by name.</p>
        </div>
        <ol className="depts" data-8b-items="">
          <li className="dept">
            <h3 className="dept__name m-text-2">Furniture</h3>
            <div className="dept__media">
              <img src="https://images.unsplash.com/photo-1666261014484-3b510d161a6d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YW50aXF1ZSUyMHdvb2RlbiUyMGNoYWlyfGVufDF8MXx8fDE3OTE0NDY4MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="1600" height="2484" alt="A carved wooden ladder-back chair against a black ground" loading="lazy" />
            </div>
            <div className="dept__info">
              <p className="m-text-3">Tom Ashby</p>
              <p className="m-text-4">Country chairs to Georgian bureaux; dates a drawer by its dovetails. Next sale 22 October.</p>
              <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:furniture@pellbridge.example">Write to Tom</a>
            </div>
          </li>
          <li className="dept">
            <h3 className="dept__name m-text-2">Silver</h3>
            <div className="dept__media">
              <img src="https://images.unsplash.com/photo-1687818796151-9b855657b7e3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YW50aXF1ZSUyMHNpbHZlciUyMHRlYXBvdHxlbnwxfDB8fHwxNzkxNDQ2ODAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="1600" height="1067" alt="A shelf of antique silver teapots and jugs catching warm light" loading="lazy" />
            </div>
            <div className="dept__info">
              <p className="m-text-3">Ruth Okafor</p>
              <p className="m-text-4">Reads hallmarks the way others read headlines. Next sale 22 October.</p>
              <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:silver@pellbridge.example">Write to Ruth</a>
            </div>
          </li>
          <li className="dept">
            <h3 className="dept__name m-text-2">Pictures</h3>
            <div className="dept__media">
              <img src="https://images.unsplash.com/photo-1583934555907-e09d75b81467?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b2lsJTIwcG9ydHJhaXQlMjBwYWludGluZ3xlbnwxfDF8fHwxNzkxNDQ2Nzk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="1600" height="1944" alt="Oil portrait of a curly-haired man in a black coat and white cravat" loading="lazy" />
            </div>
            <div className="dept__info">
              <p className="m-text-3">Hal Pellbridge</p>
              <p className="m-text-4">Fourth of the family at the rostrum; cleaned the corner of lot one. Next sale 22 October.</p>
              <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:pictures@pellbridge.example">Write to Hal</a>
            </div>
          </li>
          <li className="dept">
            <h3 className="dept__name m-text-2">Books &amp; Maps</h3>
            <div className="dept__media">
              <img src="https://images.unsplash.com/photo-1785707087518-0466dee85e51?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGFudGlxdWUlMjBsZWF0aGVyJTIwYm9va3N8ZW58MXwwfHx8MTc5MTQ0NjgyNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="1600" height="1067" alt="A row of old books with worn, faded vellum spines" loading="lazy" />
            </div>
            <div className="dept__info">
              <p className="m-text-3">Imogen Vey</p>
              <p className="m-text-4">Collations, bindings and the occasional pressed flower. Next sale 29 October.</p>
              <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:books@pellbridge.example">Write to Imogen</a>
            </div>
          </li>
          <li className="dept">
            <h3 className="dept__name m-text-2">Ceramics &amp; Glass</h3>
            <div className="dept__media">
              <img src="https://images.unsplash.com/photo-1777791374884-05e7aebfe0a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cG9yY2VsYWluJTIwdmFzZSUyMGFudGlxdWV8ZW58MXwxfHx8MTc5MTQ0NjgwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="1600" height="2400" alt="Shelves of painted plates and vases lit in a dark cabinet" loading="lazy" />
            </div>
            <div className="dept__info">
              <p className="m-text-3">Sunil Marr</p>
              <p className="m-text-4">Lowestoft to studio pottery; holds every cup up to the light. Next sale 19 November.</p>
              <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:ceramics@pellbridge.example">Write to Sunil</a>
            </div>
          </li>
          <li className="dept">
            <h3 className="dept__name m-text-2">Jewellery &amp; Watches</h3>
            <div className="dept__media">
              <img src="https://images.unsplash.com/photo-1787181236069-138a15929bad?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YW50aXF1ZSUyMHBvY2tldCUyMHdhdGNofGVufDF8Mnx8fDE3OTE0NDY4MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=320&amp;q=60" width="1600" height="1600" alt="The engraved gold movement of a pocket watch against black" loading="lazy" />
            </div>
            <div className="dept__info">
              <p className="m-text-3">Clara Dunne</p>
              <p className="m-text-4">A loupe in one hand and a cup of tea in the other. Next sale 5 November.</p>
              <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:jewellery@pellbridge.example">Write to Clara</a>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
