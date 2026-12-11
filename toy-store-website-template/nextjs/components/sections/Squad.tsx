import type { CSSProperties } from 'react';

/** squad: five trading cards of child testers, each with an age tab, photo, role and a handwritten verdict (animation: scene:squad) */
export default function Squad() {
  return (
    <section id="squad" data-8b-section="squad" aria-labelledby="squad-title">
      <header className="sq-head u-wrap">
        <h2 id="squad-title" className="m-text-3">Meet the Test Squad</h2>
        <p className="m-text-4">Kids from the streets around the shop. They get new toys a month before anyone else, and their verdicts go on our shelf tags word for word.</p>
      </header>
      <ul className="sq-deck u-wrap" data-8b-items=":scope > li">
        <li className="sq-card" style={{ '--squad-li-sq-card-translate-from': "60px", '--squad-li-sq-card-translate-from-2': "266.05px" } as CSSProperties}>
          <article className="sq-card__in u-notch">
            <p className="u-notch__tab sq-age m-text-5">Age 6</p>
            <h3 className="m-text-7 sq-name">Rosa</h3>
            <figure className="sq-photo">
              <img src="https://images.unsplash.com/photo-1624641328326-ecb54b7cff1f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2lybCUyMHBsYXlpbmclMjB3aXRoJTIwYmxvY2tzfGVufDF8MXx8fDE3OTE0MTQ0NzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A girl concentrating on a colourful wooden puzzle" width="1856" height="2784" loading="lazy" />
            </figure>
            <p className="m-text-5 sq-role">Puzzle inspector</p>
            <p className="m-text-6 sq-verdict">“The farm one has a pig missing. I checked twice.”</p>
          </article>
        </li>
        <li className="sq-card" style={{ '--squad-li-sq-card-translate-from': "-27.467vw", '--squad-li-sq-card-translate-from-2': "256.05px" } as CSSProperties}>
          <article className="sq-card__in u-notch">
            <p className="u-notch__tab sq-age m-text-5">Age 3</p>
            <h3 className="m-text-7 sq-name">Theo</h3>
            <figure className="sq-photo">
              <img src="https://images.unsplash.com/photo-1723625757222-01262d333d89?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A curly-haired toddler laughing with his hands together" width="4480" height="6720" loading="lazy" />
            </figure>
            <p className="m-text-5 sq-role">Drop tester</p>
            <p className="m-text-6 sq-verdict">“I threw it down the stairs. It's fine.”</p>
          </article>
        </li>
        <li className="sq-card" style={{ '--squad-li-sq-card-translate-from': "23.467vw", '--squad-li-sq-card-translate-from-2': "-0.35px" } as CSSProperties}>
          <article className="sq-card__in u-notch">
            <p className="u-notch__tab sq-age m-text-5">Age 9</p>
            <h3 className="m-text-7 sq-name">Amara</h3>
            <figure className="sq-photo">
              <img src="https://images.unsplash.com/photo-1648515471792-c13c754aa6e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGtpZCUyMGxhdWdoaW5nJTIwcGxheWluZ3xlbnwxfDF8fHwxNzkxNDE0NDczfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" alt="A girl with pigtails grinning over the edge of a table" width="4329" height="6494" loading="lazy" />
            </figure>
            <p className="m-text-5 sq-role">Chief button-presser</p>
            <p className="m-text-6 sq-verdict">“If it doesn't beep, I'm not interested.”</p>
          </article>
        </li>
        <li className="sq-card" style={{ '--squad-li-sq-card-translate-from': "-75px", '--squad-li-sq-card-translate-from-2': "9.65px" } as CSSProperties}>
          <article className="sq-card__in u-notch">
            <p className="u-notch__tab sq-age m-text-5">Age 5</p>
            <h3 className="m-text-7 sq-name">Lily</h3>
            <figure className="sq-photo">
              <img src="https://images.unsplash.com/photo-1606080255438-f908756a0169?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A small girl laughing as she peeks round a wooden fence" width="2118" height="3672" loading="lazy" />
            </figure>
            <p className="m-text-5 sq-role">Hide-and-seek adviser</p>
            <p className="m-text-6 sq-verdict">“The box was better than the toy. Keep both.”</p>
          </article>
        </li>
        <li className="sq-card" style={{ '--squad-li-sq-card-translate-from': "27.5px", '--squad-li-sq-card-translate-from-2': "-226.4px" } as CSSProperties}>
          <article className="sq-card__in u-notch">
            <p className="u-notch__tab sq-age m-text-5">Age 10</p>
            <h3 className="m-text-7 sq-name">Jonah</h3>
            <figure className="sq-photo">
              <img src="https://images.unsplash.com/photo-1571593992702-27f222d4059a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A boy laughing with his friends outdoors" width="2932" height="4398" loading="lazy" />
            </figure>
            <p className="m-text-5 sq-role">Board game referee</p>
            <p className="m-text-6 sq-verdict">“Nobody cried. That means it's a good game.”</p>
          </article>
        </li>
      </ul>
    </section>
  );
}
