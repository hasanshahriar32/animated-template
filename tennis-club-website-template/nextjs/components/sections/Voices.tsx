import type { CSSProperties } from 'react';

/** voices: four member quotes on light cards that stack and tilt, under a brick-orange band line (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices" aria-labelledby="voices-title">
      <div className="vc-head">
        <h2 className="m-text-2" id="voices-title">Members talk</h2>
      </div>
      <p className="vc-band m-text-2" style={{ '--len': "17" } as CSSProperties}>On red since 1962</p>
      <ul className="vc-stack" data-8b-items="" data-8b-fixed="4">
        <li className="vc-card m-surface">
          <blockquote className="vc-quote">
            <p className="m-text-4">“I joined at sixty-one to get fitter. Eleven years later I'm near the top of the ladder and I still can't hit a backhand.”</p>
            <footer className="vc-who">
              <p className="m-text-5">Gordon Pryce</p>
              <p className="m-text">Member since 2014</p>
            </footer>
          </blockquote>
          <figure className="vc-photo">
            <img src="https://images.unsplash.com/photo-1552663470-a4d243737e93?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b2xkZXIlMjBtYW4lMjBwb3J0cmFpdCUyMHRlbm5pc3xlbnwxfDJ8fHwxNzkxNDY2ODM5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" width="1600" height="1600" alt="Gordon, grey-haired, in a checked shirt outdoors" loading="lazy" />
          </figure>
        </li>
        <li className="vc-card m-surface">
          <blockquote className="vc-quote">
            <p className="m-text-4">“My daughter started at the wall when she was six. Now she beats me on Kiln Row and tells the whole table at dinner.”</p>
            <footer className="vc-who">
              <p className="m-text-5">Amara Lewis</p>
              <p className="m-text">Parent and member since 2019</p>
            </footer>
          </blockquote>
          <figure className="vc-photo">
            <img src="https://images.unsplash.com/photo-1717938464876-ab15931d035b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d29tYW4lMjBwb3J0cmFpdCUyMHJlZCUyMGxpZ2h0fGVufDF8Mnx8fDE3OTE0NjY4MzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" width="1600" height="1600" alt="Amara in a red shirt, lit by warm red light, looking up" loading="lazy" />
          </figure>
        </li>
        <li className="vc-card m-surface">
          <blockquote className="vc-quote">
            <p className="m-text-4">“Clay changed my game. You slide, you wait, you build the point. Hard courts feel rushed to me now.”</p>
            <footer className="vc-who">
              <p className="m-text-5">Joel Brennan</p>
              <p className="m-text">Tuesday league, division one</p>
            </footer>
          </blockquote>
          <figure className="vc-photo">
            <img src="https://images.unsplash.com/photo-1578876140448-191100ebf67d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWFuJTIwcG9ydHJhaXQlMjB3YXJtJTIwbGlnaHR8ZW58MXwyfHx8MTc5MTQ2NjgzN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" width="1600" height="1752" alt="Joel in a white T-shirt leaning by a window in orange evening light" loading="lazy" />
          </figure>
        </li>
        <li className="vc-card m-surface">
          <blockquote className="vc-quote">
            <p className="m-text-4">“I moved to Leeds knowing nobody. Friday nights gave me a doubles partner and four friends inside a month.”</p>
            <footer className="vc-who">
              <p className="m-text-5">Mei Tanaka</p>
              <p className="m-text">Member since 2023</p>
            </footer>
          </blockquote>
          <figure className="vc-photo">
            <img src="https://images.unsplash.com/photo-1583853262438-ba0b42631558?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjBwb3J0cmFpdCUyMHJlZCUyMGxpZ2h0fGVufDF8Mnx8fDE3OTE0NjY4MzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=500&amp;q=60" width="1600" height="1600" alt="Mei in a dark hoodie at night, her face lit red" loading="lazy" />
          </figure>
        </li>
      </ul>
    </section>
  );
}
