import type { CSSProperties } from 'react';

/** room: the venue in three facts: a heading, two photos and three short blocks (distance to the mic, the train, the brick vault) */
export default function Room() {
  return (
    <section id="room" data-8b-section="room">
      <h2 className="m-text-2 rm__title" data-8b-motion="arrowLine">
        <span className="ln">One arch, </span>
        <span className="ln">164 seats, <svg className="ar ar--down" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1v38M2 25l14 14 14-14" /></svg></span>
        <span className="ln">
          <span className="hl">nowhere to hide<svg className="brush" viewBox="0 0 320 48" preserveAspectRatio="none" aria-hidden="true" data-8b-motion="brush" data-8b-enter="93%"><path style={{ '--motion-brush-len': "312px" } as CSSProperties} d="M8 34C70 22 150 17 232 20s70 7 82-5" strokeWidth="13" /><path style={{ '--motion-brush-len': "239px" } as CSSProperties} d="M34 41c66-9 150-12 236-9" strokeWidth="5" /></svg></span>
        </span>
      </h2>
      <div className="rm__stage">
        <figure className="m-frame rm__wide">
          <img src="https://images.unsplash.com/photo-1641903806973-17eaf2d2634f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bWljcm9waG9uZSUyMHN0YWdlJTIwc3BvdGxpZ2h0JTIwZGFya3xlbnwxfDB8fHwxNzkxNDU1NTM3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1220&amp;q=60" alt="The microphone waiting in front of the bare brick wall of the stage" width="1600" height="1067" loading="lazy" />
        </figure>
        <figure className="m-frame-2 rm__round">
          <img src="https://images.unsplash.com/photo-1775206603083-c9f169776374?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YnJpY2slMjBhcmNoJTIwYmFyJTIwaW50ZXJpb3IlMjBuaWdodHxlbnwxfDB8fHwxNzkxNDU1NTAzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="The brick arches of the corridor, strung with warm bulbs" width="1600" height="1066" loading="lazy" />
        </figure>
      </div>
      <div className="rm__facts" data-8b-items=":scope > .rm__fact">
        <div className="rm__fact">
          <p className="m-pill">Nine metres</p>
          <p className="m-text">No seat is further than that from the mic, so the comic can see you. They will.</p>
        </div>
        <div className="rm__fact">
          <p className="m-pill">The 21:12</p>
          <p className="m-text">A train rolls over the arch every night at 21:12. Good comics learn to land a punchline on it.</p>
        </div>
        <div className="rm__fact">
          <p className="m-pill">Low brick vault</p>
          <p className="m-text">The ceiling throws every laugh back into the room. A half-full Tuesday sounds like a sold-out Friday.</p>
        </div>
      </div>
    </section>
  );
}
