import type { CSSProperties } from 'react';

export default function GaitLab() {
  return (
    <section id="gait" data-8b-section="gait-lab" aria-labelledby="gait-title">
      <div className="ga-track">
        <div className="ga-pin">
          <div className="ga-text cell cell--pale">
            <h2 className="m-text-2" id="gait-title">We watch you walk</h2>
            <p className="m-text">On the treadmill, filmed from behind and from the side at 240 frames a second. Slowed down, a stride shows what a foot does under load, and why a knee, hip or back keeps complaining.</p>
          </div>
          <div className="ga-stage cell">
            <img src="https://images.unsplash.com/photo-1695918425801-41dd27ed8277?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dHJlYWRtaWxsJTIwcnVubmluZyUyMGxlZ3N8ZW58MXwwfHx8MTc5MTU3MDMwNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1360&amp;q=60" alt="A man in shorts mid-stride running across a lawn" width="1600" height="1067" loading="lazy" />
          </div>
        </div>
      </div>
      <ol className="ga-notes" data-8b-items=":scope > li" data-8b-fixed="4">
        <li className="ga-note cell cell--lime" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
          <h3 className="m-text-3">Heel strike</h3>
          <p className="m-text">Does the heel land square, or roll in before the arch can take the weight?</p>
        </li>
        <li className="ga-note cell cell--lime" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
          <h3 className="m-text-3">Loading</h3>
          <p className="m-text">How far the arch drops as the body passes over it, and how quickly it recovers.</p>
        </li>
        <li className="ga-note cell cell--lime" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
          <h3 className="m-text-3">Push-off</h3>
          <p className="m-text">Whether the big toe bends enough to push, or the foot twists out to avoid it.</p>
        </li>
        <li className="ga-note cell cell--lime" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
          <h3 className="m-text-3">Swing</h3>
          <p className="m-text">Hips, knees and arm swing, because a foot problem rarely stays in the foot.</p>
        </li>
      </ol>
    </section>
  );
}
