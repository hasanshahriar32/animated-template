import type { CSSProperties } from 'react';

/** offices: an arc of ten city photos turning around a paragraph, then three office addresses and phones (animation: scene:offices) */
export default function Offices() {
  return (
    <section id="offices" className="offices" data-8b-section="offices">
      <h2 className="m-text-3 offices__title">Three offices, and partner firms in twelve more countries.</h2>
      <div className="offices__stage">
        <ul className="offices__ring" data-8b-items=":scope > li">
          <li className="city" style={{ '--city-i': "-4.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1758441395607-28172cc8d663?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8TGlzYm9uJTIwdHJhbSUyMHN0cmVldHxlbnwxfDJ8fHwxNzkxNDAxMjgxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A red and yellow tram in a Lisbon street" width="1600" height="1600" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': "-3.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1739890806725-e9b82aeeb9ca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8TWFkcmlkJTIwc3RyZWV0JTIwYnVpbGRpbmd8ZW58MXwyfHx8MTc5MTQwMTMwNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="A domed corner building in Madrid" width="1600" height="1600" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': "-2.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1754138343152-c9be9eb2b30f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8UGFyaXMlMjByb29mdG9wc3xlbnwxfDJ8fHwxNzkxNDAxMzAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="Paris rooftops below Sacré-Cœur" width="1600" height="1460" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': "-1.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1644518877761-cfcc7b9f05fc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8TG9uZG9uJTIwc3RyZWV0JTIwYXJjaGl0ZWN0dXJlfGVufDF8Mnx8fDE3OTE0MDEyNzh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="The Millennium Bridge leading to St Paul's in London" width="1600" height="1760" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': "-.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1634565055864-06ac02738f15?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8RWRpbmJ1cmdoJTIwb2xkJTIwdG93bnxlbnwxfDJ8fHwxNzkxNDAxMjc3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Edinburgh Castle on its rock" width="1600" height="1740" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': ".5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1699791912534-007c6ea82878?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8RHVibGluJTIwR2VvcmdpYW4lMjBkb29yc3xlbnwxfDJ8fHwxNzkxNDAxMjc5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="An ivy-covered Georgian building in Dublin" width="1600" height="1600" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': "1.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1703870604716-70fa10dd2b3e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8QW1zdGVyZGFtJTIwY2FuYWwlMjBob3VzZXN8ZW58MXwyfHx8MTc5MTQwMTI3OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="Canal houses and a bicycle by the water in Amsterdam" width="1600" height="1600" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': "2.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1736247150811-689481e7a778?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Q29wZW5oYWdlbiUyMGhhcmJvdXJ8ZW58MXwyfHx8MTc5MTQwMTI4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Coloured harbour houses and a red boat in Copenhagen" width="1600" height="1600" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': "3.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1595036969386-a68369442612?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8U3RvY2tob2xtJTIwb2xkJTIwdG93bnxlbnwxfDJ8fHwxNzkxNDAxMzAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A narrow lane of ochre houses in Stockholm's old town" width="1600" height="1600" loading="lazy" />
          </li>
          <li className="city" style={{ '--city-i': "4.5" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1722089239079-562e29bac049?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8TWlsYW4lMjBhcmNoaXRlY3R1cmV8ZW58MXwyfHx8MTc5MTQwMTMwNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="Milan Cathedral against a blue sky" width="1600" height="1600" loading="lazy" />
          </li>
        </ul>
        <p className="m-text-6 offices__note">From Edinburgh, London and Dublin we act across Europe, with partner firms in Lisbon, Madrid, Paris, Amsterdam, Copenhagen, Stockholm, Milan and five more countries, briefed in one call and billed through us.</p>
      </div>
      <ul className="offices__list" data-8b-items=":scope > li">
        <li data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > *">
          <h3 className="offices__city" data-rule-part="">Edinburgh</h3>
          <p className="m-text-7" data-rule-part="">1 Example Street, Edinburgh EH1 0ZZ</p>
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000" data-rule-part="">+44 131 000 0000</a>
        </li>
        <li data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > *">
          <h3 className="offices__city" data-rule-part="">London</h3>
          <p className="m-text-7" data-rule-part="">1 Example Street, London WC1R 0ZZ</p>
          <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000" data-rule-part="">+44 20 0000 0000</a>
        </li>
        <li data-8b-motion="rule" data-8b-enter="90%" data-8b-items=":scope > *">
          <h3 className="offices__city" data-rule-part="">Dublin</h3>
          <p className="m-text-7" data-rule-part="">1 Example Street, Dublin 2</p>
          <a data-8b-placeholder="phone" className="m-link" href="tel:+35310000000" data-rule-part="">+353 1 000 0000</a>
        </li>
      </ul>
    </section>
  );
}
