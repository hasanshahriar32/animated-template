/** room: facts about the studio room beside a pile of five tilted photos (animation: scene:room) */
export default function Room() {
  return (
    <section id="room" data-8b-section="room" aria-labelledby="room-title">
      <div className="rm__grid">
        <div className="rm__text">
          <h2 className="m-text-2" id="room-title" data-8b-motion="rise" data-8b-items=":scope > span"><span>One big</span> <span>loud room</span></h2>
          <p className="m-text-5">The whole first floor of an old wool mill, painted in triangles and built for jumping.</p>
          <dl className="rm__facts">
            <div>
              <dt className="m-text-3">Floor</dt>
              <dd className="m-text">Sprung maple, kind to knees and ankles.</dd>
            </div>
            <div>
              <dt className="m-text-3">Mirrors</dt>
              <dd className="m-text">On two walls, so you see the coach from any spot.</dd>
            </div>
            <div>
              <dt className="m-text-3">Sound</dt>
              <dd className="m-text">A proper speaker stack, loud but never painful.</dd>
            </div>
            <div>
              <dt className="m-text-3">Air</dt>
              <dd className="m-text">Big windows and ceiling fans keep the peak bearable.</dd>
            </div>
            <div>
              <dt className="m-text-3">Changing</dt>
              <dd className="m-text">Showers, lockers and hair dryers, free with every class.</dd>
            </div>
            <div>
              <dt className="m-text-3">Spots</dt>
              <dd className="m-text">32 a class, bookable seven days ahead.</dd>
            </div>
          </dl>
        </div>
        <div className="rm__pile">
          <div className="rm__shot rm__shot--1 m-photo">
            <img src="https://images.unsplash.com/photo-1787724691140-94b3f9867e67?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGRhbmNlJTIwc3R1ZGlvJTIwd29vZGVuJTIwZmxvb3J8ZW58MXwwfHx8MTc5MTM2NTY0OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=880&q=60" alt="A dance class moving across the studio in front of the triangle-painted wall" width="3840" height="2160" loading="lazy" />
          </div>
          <div className="rm__shot rm__shot--2 m-photo">
            <img src="https://images.unsplash.com/photo-1758526387683-dc34df1e7ae6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZGFuY2UlMjBzdHVkaW8lMjB3b29kZW4lMjBmbG9vcnxlbnwxfDB8fHwxNzkxMzY1NjQ4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=880&q=60" alt="A dancer in black holding a low lunge on the wooden floor" width="3840" height="2160" loading="lazy" />
          </div>
          <div className="rm__shot rm__shot--3 m-photo">
            <img src="https://images.unsplash.com/photo-1787647089633-37e49ee2e054?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z3JvdXAlMjBmaXRuZXNzJTIwaGlnaCUyMGZpdmV8ZW58MXwwfHx8MTc5MTM2NTY0OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=880&q=60" alt="A class reaching both arms up on mats under tall windows" width="3840" height="2160" loading="lazy" />
          </div>
          <div className="rm__shot rm__shot--4 m-photo">
            <img src="https://images.unsplash.com/photo-1787647089799-e0c0a582e947?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z3JvdXAlMjBmaXRuZXNzJTIwaGlnaCUyMGZpdmV8ZW58MXwwfHx8MTc5MTM2NTY0OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=880&q=60" alt="Students holding a warrior pose with their arms stretched wide" width="3840" height="2160" loading="lazy" />
          </div>
          <div className="rm__shot rm__shot--5 m-photo">
            <img src="https://images.unsplash.com/photo-1787724691026-60cfd8b2e255?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZGFuY2UlMjBzdHVkaW8lMjB3b29kZW4lMjBmbG9vcnxlbnwxfDB8fHwxNzkxMzY1NjQ4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=880&q=60" alt="Feet in silver trainers mid-step on the maple floor" width="3840" height="2160" loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  );
}
