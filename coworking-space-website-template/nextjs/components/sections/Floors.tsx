import type { CSSProperties } from 'react';

/** floors: five floors from the roof to the ground, each with a giant name that changes weight, a loudness meter, a note and a photo (animation: scene:floors) */
export default function Floors() {
  return (
    <section id="floors" data-8b-section="floors" aria-labelledby="floors-title">
      <div className="floors__head">
        <h2 className="m-text-2" id="floors-title" data-8b-motion="lift">The higher you climb, the quieter it gets</h2>
        <p className="floors__lead m-text-4" data-8b-motion="lift">Five levels, one rule each. Pick a floor by how much of other people you want around you today.</p>
      </div>
      <ol className="floors__list" data-8b-items="" data-8b-fixed="5">
        <li className="floor" style={{ '--vol': "200" } as CSSProperties}>
          <p className="floor__level m-text-3">
            <span>Roof</span>
            <span className="floor__meter" aria-hidden="true">
              <span className="floor__fill" />
            </span>
          </p>
          <h3 className="floor__name">Terrace</h3>
          <p className="floor__note m-text"><strong>Birdsong.</strong> Planters, long tables and the sky, from April to November. Laptops welcome; calls go to the stairwell.</p>
          <figure className="floor__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1774280898104-d329acaae7b7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cm9vZnRvcCUyMHRlcnJhY2UlMjBjaXR5JTIwY2hhaXJzfGVufDF8MHx8fDE3OTE0NjI1MDh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" alt="A laptop on a table on a rooftop terrace at sunset" width="5822" height="3881" loading="lazy" />
          </figure>
        </li>
        <li className="floor" style={{ '--vol': "300" } as CSSProperties}>
          <p className="floor__level m-text-3">
            <span>Third floor</span>
            <span className="floor__meter" aria-hidden="true">
              <span className="floor__fill" />
            </span>
          </p>
          <h3 className="floor__name">Quiet floor</h3>
          <p className="floor__note m-text"><strong>Silence.</strong> Library rules from nine to six: no calls, no meetings, soft keys. Forty desks and the best light.</p>
          <figure className="floor__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1776553410834-9f59068c5bf4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bGlicmFyeSUyMHJlYWRpbmclMjByb29tfGVufDF8MXx8fDE3OTE0NjI0NzZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=180&q=60" alt="Rows of lit bookshelves under a wooden ceiling" width="4000" height="6000" loading="lazy" />
          </figure>
        </li>
        <li className="floor" style={{ '--vol': "450" } as CSSProperties}>
          <p className="floor__level m-text-3">
            <span>Second floor</span>
            <span className="floor__meter" aria-hidden="true">
              <span className="floor__fill" />
            </span>
          </p>
          <h3 className="floor__name">Studios</h3>
          <p className="floor__note m-text"><strong>Closed doors.</strong> Lockable studios and four meeting rooms. Whatever is said inside stays inside.</p>
          <figure className="floor__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1716703433576-13ff2922db95?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c21hbGwlMjBwcml2YXRlJTIwb2ZmaWNlJTIwc3R1ZGlvfGVufDF8MHx8fDE3OTE0NjI1MDd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" alt="Two yellow armchairs and a small round table in a grey studio" width="6240" height="4160" loading="lazy" />
          </figure>
        </li>
        <li className="floor" style={{ '--vol': "650" } as CSSProperties}>
          <p className="floor__level m-text-3">
            <span>First floor</span>
            <span className="floor__meter" aria-hidden="true">
              <span className="floor__fill" />
            </span>
          </p>
          <h3 className="floor__name">Open desks</h3>
          <p className="floor__note m-text"><strong>Conversation.</strong> Hot desks by the windows, nine phone booths and a printer that behaves.</p>
          <figure className="floor__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1690378820474-b468b8ee64d3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cGVvcGxlJTIwd29ya2luZyUyMGxhcHRvcHMlMjBzaGFyZWQlMjB0YWJsZXxlbnwxfDB8fHwxNzkxNDYyNTQ2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" alt="Three people working on laptops around a shared white table" width="4032" height="2688" loading="lazy" />
          </figure>
        </li>
        <li className="floor" style={{ '--vol': "900" } as CSSProperties}>
          <p className="floor__level m-text-3">
            <span>Ground floor</span>
            <span className="floor__meter" aria-hidden="true">
              <span className="floor__fill" />
            </span>
          </p>
          <h3 className="floor__name">Kitchen</h3>
          <p className="floor__note m-text"><strong>Chatter.</strong> The café counter, the long table and lunch at one. Talking is the point down here.</p>
          <figure className="floor__photo m-leaf">
            <img src="https://images.unsplash.com/photo-1612299065617-f883adb67bd1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b2ZmaWNlJTIwa2l0Y2hlbiUyMHBlb3BsZSUyMGNvZmZlZXxlbnwxfDB8fHwxNzkxNDYyNTQ1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=210&q=60" alt="A man laughing in a white kitchen beside an espresso machine" width="4160" height="2768" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
