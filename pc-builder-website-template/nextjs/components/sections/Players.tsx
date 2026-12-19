import type { CSSProperties } from 'react';

/** players: four text message threads from customers, each with a portrait, a reply from the builder and the rig name */
export default function Players() {
  return (
    <section id="players" data-8b-section="players">
      <div className="l-wrap">
        <div className="py-head" data-8b-motion="lift">
          <div className="m-head">
            <p className="m-head__label">Players</p>
            <p className="m-head__meta">From the builders' inbox</p>
          </div>
          <div className="l-intro">
            <h2 className="m-text-3">What they texted us after</h2>
            <p className="m-text py-lead">Every rig comes with the builder's number. Some people use it for problems. Most use it for this.</p>
          </div>
        </div>
        <div className="py-grid" data-8b-items="">
          <article className="py-thread">
            <div className="py-who">
              <img src="https://images.unsplash.com/photo-1717828103082-f8bed0e8c1c1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Z2FtZXIlMjBoZWFkc2V0JTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ2MjUxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=80&amp;q=60" alt="Portrait of Marcus in headphones" width="92" height="92" loading="lazy" />
              <div>
                <p className="m-text-6">Marcus Bell</p>
                <p className="m-text-4">Houston, TX</p>
              </div>
            </div>
            <p className="py-bubble m-text-7" data-8b-motion="pop" style={{ '--pop-delay': "0s" } as CSSProperties}>First night with it and I forgot it was on. Genuinely can't hear it over my own breathing.</p>
            <p className="py-bubble py-bubble--reply m-text-7" data-8b-motion="pop" style={{ '--pop-delay': "0.28s" } as CSSProperties}>That's the slow fan curve doing its job. Enjoy it, Marcus.</p>
            <p className="py-rig m-text-4">Rig: Quiet Hours</p>
          </article>
          <article className="py-thread">
            <div className="py-who">
              <img src="https://images.unsplash.com/photo-1665995087687-568baf5acf0a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGdhbWVyJTIwaGVhZHNldCUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTE0NjI1MTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=80&amp;q=60" alt="Portrait of Diego laughing in headphones" width="92" height="92" loading="lazy" />
              <div>
                <p className="m-text-6">Diego Alvarez</p>
                <p className="m-text-4">San Antonio, TX</p>
              </div>
            </div>
            <p className="py-bubble m-text-7" data-8b-motion="pop" style={{ '--pop-delay': "0s" } as CSSProperties}>Took it to a LAN in a backpack and three people asked who built it. I gave them your number.</p>
            <p className="py-bubble py-bubble--reply m-text-7" data-8b-motion="pop" style={{ '--pop-delay': "0.28s" } as CSSProperties}>Two of them called already. We owe you a fresh repaste.</p>
            <p className="py-rig m-text-4">Rig: Carry-on</p>
          </article>
          <article className="py-thread">
            <div className="py-who">
              <img src="https://images.unsplash.com/photo-1661983229288-aef7f55dbcd4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Z2FtZXIlMjBoZWFkc2V0JTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ2MjUxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=80&amp;q=60" alt="Portrait of Sam in headphones" width="92" height="92" loading="lazy" />
              <div>
                <p className="m-text-6">Sam Okafor</p>
                <p className="m-text-4">Denver, CO</p>
              </div>
            </div>
            <p className="py-bubble m-text-7" data-8b-motion="pop" style={{ '--pop-delay': "0s" } as CSSProperties}>Six-hour stream, zero dropped frames, and the room stayed cool. The report said it would. It did.</p>
            <p className="py-bubble py-bubble--reply m-text-7" data-8b-motion="pop" style={{ '--pop-delay': "0.28s" } as CSSProperties}>That's what the two days on our test shelf are for.</p>
            <p className="py-rig m-text-4">Rig: Night Shift</p>
          </article>
          <article className="py-thread">
            <div className="py-who">
              <img src="https://images.unsplash.com/photo-1599220274056-a6cdbe06c2c0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z2FtZXIlMjBoZWFkc2V0JTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTQ2MjUxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=80&amp;q=60" alt="Portrait of Jess covering her face in mock disbelief" width="92" height="92" loading="lazy" />
              <div>
                <p className="m-text-6">Jess Moreau</p>
                <p className="m-text-4">Austin, TX</p>
              </div>
            </div>
            <p className="py-bubble m-text-7" data-8b-motion="pop" style={{ '--pop-delay': "0s" } as CSSProperties}>You set up all three screens before you left. I just sat down and drove. Who does that?</p>
            <p className="py-bubble py-bubble--reply m-text-7" data-8b-motion="pop" style={{ '--pop-delay': "0.28s" } as CSSProperties}>We do, inside sixty miles. See you at the yearly service.</p>
            <p className="py-rig m-text-4">Rig: Snowline</p>
          </article>
        </div>
      </div>
    </section>
  );
}
