import type { CSSProperties } from 'react';

/** artists: five resident artists as huge two-weight names with a role line and an arch portrait each (animation: scene:artists) */
export default function Artists() {
  return (
    <section id="artists" data-8b-section="artists" aria-labelledby="artists-title">
      <div className="ar-head">
        <div className="ar-head__aside">
          <p className="m-text-5">In residence this winter</p>
        </div>
        <div className="ar-head__main">
          <h2 className="m-text-4" id="artists-title" data-8b-motion="rise"><span className="m-text-4__ln">Five artists</span> <span className="m-text-4__ln m-text-4__b">who work at night</span></h2>
          <p className="m-text">Each resident has a key to the building and a room after closing. Each one chooses a Friday film and opens the studio for one evening.</p>
        </div>
      </div>
      <ul className="ar-list" data-8b-items=":scope > .ar-row">
        <li className="ar-row">
          <p className="m-text-4 ar-name" style={{ '--len': "10" } as CSSProperties}><span className="ar-first">Ines</span> <span className="m-text-4__b ar-last">Varga</span></p>
          <p className="m-text-2 ar-role">Photographer · long exposures of empty rooms</p>
          <figure className="m-arch ar-portrait">
            <img src="https://images.unsplash.com/photo-1710527304331-4186db4ee708?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d29tYW4lMjBwb3J0cmFpdCUyMGJsYWNrJTIwYW5kJTIwd2hpdGUlMjBkYXJrJTIwc3R1ZGlvfGVufDF8MXx8fDE3OTEyMzgxNDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="Black-and-white portrait of a woman standing in the dark with her arms crossed" width="480" height="640" loading="lazy" />
          </figure>
        </li>
        <li className="ar-row">
          <p className="m-text-4 ar-name" style={{ '--len': "10" } as CSSProperties}><span className="ar-first">Tomas</span> <span className="m-text-4__b ar-last">Reyl</span></p>
          <p className="m-text-2 ar-role">Light artist · the Red Room this season</p>
          <figure className="m-arch ar-portrait">
            <img src="https://images.unsplash.com/photo-1627890458144-4c0c481bf4b8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YXJ0aXN0JTIwcG9ydHJhaXQlMjBzdHVkaW8lMjBtb29keXxlbnwxfDF8fHwxNzkxMjM2Mzk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="A man in a dark t-shirt in profile, half in shadow" width="480" height="640" loading="lazy" />
          </figure>
        </li>
        <li className="ar-row">
          <p className="m-text-4 ar-name" style={{ '--len': "12" } as CSSProperties}><span className="ar-first">Oumar</span> <span className="m-text-4__b ar-last">Diallo</span></p>
          <p className="m-text-2 ar-role">Painter · portraits by lamplight</p>
          <figure className="m-arch ar-portrait">
            <img src="https://images.unsplash.com/photo-1764112781095-24e1bf17eec9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YXJ0aXN0JTIwcG9ydHJhaXQlMjBzdHVkaW8lMjBtb29keXxlbnwxfDF8fHwxNzkxMjM2Mzk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="An older man with a white beard sitting in an armchair in a dim room" width="480" height="640" loading="lazy" />
          </figure>
        </li>
        <li className="ar-row">
          <p className="m-text-4 ar-name" style={{ '--len': "10" } as CSSProperties}><span className="ar-first">Lev</span> <span className="m-text-4__b ar-last">Aranda</span></p>
          <p className="m-text-2 ar-role">Filmmaker · Headlights, 16 October</p>
          <figure className="m-arch ar-portrait">
            <img src="https://images.unsplash.com/photo-1771986918201-0bd73288f95e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YXJ0aXN0JTIwcG9ydHJhaXQlMjBzdHVkaW8lMjBtb29keXxlbnwxfDF8fHwxNzkxMjM2Mzk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="Black-and-white portrait of a young man in a suit looking away" width="480" height="640" loading="lazy" />
          </figure>
        </li>
        <li className="ar-row">
          <p className="m-text-4 ar-name" style={{ '--len': "10" } as CSSProperties}><span className="ar-first">Ruben</span> <span className="m-text-4__b ar-last">Hale</span></p>
          <p className="m-text-2 ar-role">Choreographer · Floorwork, 24 October</p>
          <figure className="m-arch ar-portrait">
            <img src="https://images.unsplash.com/photo-1774966425655-7b632a38702e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8YXJ0aXN0JTIwcG9ydHJhaXQlMjBzdHVkaW8lMjBtb29keXxlbnwxfDF8fHwxNzkxMjM2Mzk4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=170&amp;q=60" alt="Black-and-white photograph of a bearded man moving, blurred by a long exposure" width="480" height="640" loading="lazy" />
          </figure>
        </li>
      </ul>
    </section>
  );
}
