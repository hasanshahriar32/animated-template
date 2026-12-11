import type { CSSProperties } from 'react';

/** club: three monthly parcels (Pair, Board, Cellar) with photos, prices and join buttons, dealt out of one stack (animation: scene:club) */
export default function Club() {
  return (
    <section id="club" data-8b-section="club" aria-labelledby="club-title">
      <div className="club__head">
        <h2 className="m-text-3" id="club-title">The cellar club</h2>
        <p className="m-text-8">A parcel on the first Friday of every month: whatever is best in the cellar right now, cut that morning, with notes from whoever turned it.</p>
      </div>
      <ul className="club__parcels" data-8b-items=":scope > .club__parcel" data-8b-fixed="3">
        <li className="club__parcel" style={{ '--club-li-club-parcel-translate-3-from': "106.928%", '--club-li-club-parcel-translate-3-from-2': "0px", '--club-li-club-parcel-rotate-3-from': "-7deg", '--club-li-club-parcel-translate-from': "-60vw", '--club-li-club-parcel-rotate-from': "-9.8deg" } as CSSProperties}>
          <figure className="club__photo">
            <img src="https://images.unsplash.com/photo-1775203308520-b44f5ff4492c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Ymx1ZSUyMGNoZWVzZXxlbnwxfDF8fHwxNzkxNDExODM0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="Three cheeses with figs and jam on a dark board" width="2362" height="3463" loading="lazy" />
          </figure>
          <div className="club__body">
            <h3 className="m-text-3 club__name">Pair</h3>
            <p className="m-text-8">Two cheeses, about 400 g, one hard and one soft.</p>
            <p className="club__price m-text-4">
              <span>Every month</span>
              <strong>£24</strong>
            </p>
            {" "}
            <a data-8b-placeholder="email" className="m-btn-2" href="mailto:hello@affina.example?subject=Cellar%20club%3A%20Pair">
              <span className="m-btn-2__label">Join with Pair</span>
            </a>
          </div>
        </li>
        <li className="club__parcel" style={{ '--club-li-club-parcel-translate-3-from': "0px", '--club-li-club-parcel-translate-3-from-2': "14px", '--club-li-club-parcel-rotate-3-from': "5deg", '--club-li-club-parcel-translate-from': "60vw", '--club-li-club-parcel-rotate-from': "7deg" } as CSSProperties}>
          <figure className="club__photo">
            <img src="https://images.unsplash.com/photo-1700760933443-84ef4f5feac4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hlZXNlJTIwYm9hcmQlMjB3b29kZW58ZW58MXwxfHx8MTc5MTQxMTkzNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="A wooden board of cut cheeses, grapes and nuts" width="4480" height="5600" loading="lazy" />
          </figure>
          <div className="club__body">
            <h3 className="m-text-3 club__name">Board</h3>
            <p className="m-text-8">Three cheeses, about 750 g, with oatcakes and a jar of chutney.</p>
            <p className="club__price m-text-4">
              <span>Every month</span>
              <strong>£39</strong>
            </p>
            {" "}
            <a data-8b-placeholder="email" className="m-btn-2" href="mailto:hello@affina.example?subject=Cellar%20club%3A%20Board">
              <span className="m-btn-2__label">Join with Board</span>
            </a>
          </div>
        </li>
        <li className="club__parcel" style={{ '--club-li-club-parcel-translate-3-from': "-106.928%", '--club-li-club-parcel-translate-3-from-2': "28px", '--club-li-club-parcel-rotate-3-from': "-3deg", '--club-li-club-parcel-translate-from': "-60vw", '--club-li-club-parcel-rotate-from': "-4.2deg" } as CSSProperties}>
          <figure className="club__photo">
            <img src="https://images.unsplash.com/photo-1654184750621-1110fe5afcdc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2hlZXAlMjBtaWxrJTIwY2hlZXNlfGVufDF8MXx8fDE3OTE0MTE4Mzd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="Halves of large cheese wheels stacked on a wooden table" width="3648" height="5472" loading="lazy" />
          </figure>
          <div className="club__body">
            <h3 className="m-text-3 club__name">Cellar</h3>
            <p className="m-text-8">Five cheeses, about 1.2 kg, always including one small whole wheel.</p>
            <p className="club__price m-text-4">
              <span>Every month</span>
              <strong>£62</strong>
            </p>
            {" "}
            <a data-8b-placeholder="email" className="m-btn-2" href="mailto:hello@affina.example?subject=Cellar%20club%3A%20Cellar">
              <span className="m-btn-2__label">Join with Cellar</span>
            </a>
          </div>
        </li>
      </ul>
      <p className="m-text-8 club__note">Pause or cancel any month. Free delivery in York; £6.50 by next-day courier anywhere else in mainland UK.</p>
    </section>
  );
}
