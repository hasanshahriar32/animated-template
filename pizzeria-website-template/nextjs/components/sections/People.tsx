import type { CSSProperties } from 'react';

/** people: four regulars as portraits with a short quote each (animation: scene:people) */
export default function People() {
  return (
    <section id="people" data-8b-section="people" data-ground="light" aria-labelledby="people-title">
      <div className="m-wave" aria-hidden="true" data-8b-motion="swell">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      <div className="people__head">
        <h2 className="m-text-2" id="people-title">My people</h2>
        <p className="people__say m-text-5" data-8b-motion="lift" data-8b-enter="82%" data-8b-items=":scope > .m-lift">They come <span className="m-lift">for</span> the pizza. They stay <span className="m-lift">for</span> the gossip.</p>
      </div>
      <ul className="people__list" data-8b-items=":scope > li">
        <li className="person" style={{ '--people-li-person-translate-from-2': "22vh" } as CSSProperties}>
          <div className="person__photo">
            <span className="person__ring m-ring" aria-hidden="true" />
            <img src="https://images.unsplash.com/photo-1703759354715-17fcbeea4b66?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b2xkJTIwbWFuJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8MXx8fDE3OTE0NDA4Njd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Sal, an older man in a green jumper, smiling by the harbour" width="900" height="1350" loading="lazy" />
          </div>
          <h3 className="person__name m-text-2">Sal</h3>
          <p className="person__usual m-text-4">Thursdays, table four, since 1996</p>
          <p className="m-text">“I was eating here before the oven was. A Monella, extra basil, and don't rush me.”</p>
        </li>
        <li className="person" style={{ '--people-li-person-translate-from-2': "42vh" } as CSSProperties}>
          <div className="person__photo">
            <span className="person__ring m-ring" aria-hidden="true" />
            <img src="https://images.unsplash.com/photo-1598610089901-ade9d3eb16e2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hpbGQlMjBlYXRpbmclMjBwaXp6YXxlbnwxfDF8fHwxNzkxNDQwODY5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Nina sitting in a field, eating a slice of pizza" width="900" height="1350" loading="lazy" />
          </div>
          <h3 className="person__name m-text-2">Nina</h3>
          <p className="person__usual m-text-4">Big Mouth to take away</p>
          <p className="m-text">“It's meant to be dinner at home. It has never once made it home.”</p>
        </li>
        <li className="person" style={{ '--people-li-person-translate-from-2': "30vh" } as CSSProperties}>
          <div className="person__photo">
            <span className="person__ring m-ring" aria-hidden="true" />
            <img src="https://images.unsplash.com/photo-1621786074141-dc5b960e9f17?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hpbGQlMjBlYXRpbmclMjBwaXp6YXxlbnwxfDF8fHwxNzkxNDQwODY5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Theo in a grey hoodie, holding a slice and looking out of the window" width="900" height="1350" loading="lazy" />
          </div>
          <h3 className="person__name m-text-2">Theo</h3>
          <p className="person__usual m-text-4">Two slices after school</p>
          <p className="m-text">“Paid in coins, every weekday. They know my order before I open the door.”</p>
        </li>
        <li className="person" style={{ '--people-li-person-translate-from-2': "52vh" } as CSSProperties}>
          <div className="person__photo">
            <span className="person__ring m-ring" aria-hidden="true" />
            <img src="https://images.unsplash.com/photo-1656952945433-6cc98812d2a2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZGVsaXZlcnklMjByaWRlciUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NDA4NzB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=220&amp;q=60" alt="Kofi in a helmet and an orange jacket, laughing" width="900" height="1350" loading="lazy" />
          </div>
          <h3 className="person__name m-text-2">Kofi</h3>
          <p className="person__usual m-text-4">On the delivery bike</p>
          <p className="m-text">“I know every buzzer on the block, and which ones tip in pizza crusts.”</p>
        </li>
      </ul>
    </section>
  );
}
