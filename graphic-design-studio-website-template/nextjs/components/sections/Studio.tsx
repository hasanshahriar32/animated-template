import type { CSSProperties } from 'react';

/** studio: four portrait proofs dealt onto a table, with a hiring line (animation: scene:studio) */
export default function Studio() {
  return (
    <section id="studio" data-8b-section="studio" className="studio">
      <div className="studio__head">
        <h2 className="m-text-2" data-8b-motion="register">seven people, one printer</h2>
        <p className="m-text">Designers, a typographer, a bookbinder by training and the person who keeps the drums running. Four of us are here; the rest are out at a press check.</p>
      </div>
      <ul className="studio__table" data-8b-items=":scope > .studio__proof">
        <li className="studio__proof" style={{ '--studio-li-studio-proof-rotate-from': "-8deg" } as CSSProperties}>
          <div className="m-print studio__print">
            <img className="m-print__img" src="https://images.unsplash.com/photo-1654512504066-e5af36ceaa27?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cG9ydHJhaXQlMjBkZXNpZ25lciUyMHdvbWFufGVufDF8MXx8fDE3OTEyOTkxODd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="Portrait of Ilse in glasses and a white shirt" width="1600" height="2397" loading="lazy" />
          </div>
          <h3 className="m-text-6">ilse vermeer</h3>
          <p className="m-text-3">creative direction</p>
        </li>
        <li className="studio__proof" style={{ '--studio-li-studio-proof-rotate-from': "5deg" } as CSSProperties}>
          <div className="m-print studio__print">
            <img className="m-print__img" src="https://images.unsplash.com/photo-1610741141761-23b20808980e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHBvcnRyYWl0JTIwbWFuJTIwY3JlYXRpdmV8ZW58MXwxfHx8MTc5MTI5OTE4N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Portrait of Tomás in black glasses looking up" width="1600" height="2401" loading="lazy" />
          </div>
          <h3 className="m-text-6">tomás okafor</h3>
          <p className="m-text-3">type and identity</p>
        </li>
        <li className="studio__proof" style={{ '--studio-li-studio-proof-rotate-from': "-3deg" } as CSSProperties}>
          <div className="m-print studio__print">
            <img className="m-print__img" src="https://images.unsplash.com/photo-1654512697704-89cf740323a3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjBkZXNpZ25lciUyMHdvbWFufGVufDF8MXx8fDE3OTEyOTkxODd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="Portrait of June smiling on a stool in a dark suit" width="1600" height="2000" loading="lazy" />
          </div>
          <h3 className="m-text-6">june park</h3>
          <p className="m-text-3">books and editorial</p>
        </li>
        <li className="studio__proof" style={{ '--studio-li-studio-proof-rotate-from': "7deg" } as CSSProperties}>
          <div className="m-print studio__print">
            <img className="m-print__img" src="https://images.unsplash.com/photo-1669277752825-d7c26a392b4d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9ydHJhaXQlMjBtYW4lMjBjcmVhdGl2ZXxlbnwxfDF8fHwxNzkxMjk5MTg3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Portrait of Ruben with a short beard against a dark ground" width="1600" height="2397" loading="lazy" />
          </div>
          <h3 className="m-text-6">ruben de klerk</h3>
          <p className="m-text-3">print room</p>
        </li>
      </ul>
      <p className="m-text studio__hiring">We are looking for a junior designer who does not mind ink on their hands. <a className="m-link" href="#contact">write to us</a></p>
    </section>
  );
}
