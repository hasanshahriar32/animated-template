import type { CSSProperties } from 'react';

/** promises: pinned sideways track of three promises with giant pale words, a pill-shaped photo and a corridor photo (animation: scene:promises-track) */
export default function Promises() {
  return (
    <section id="promises" data-8b-section="promises">
      <div className="pr__track">
        <div className="pr__panel pr__intro">
          <h2 className="pr__title m-text-6">Three promises, written into the agreement you sign</h2>
          <p className="m-text">Not on a poster in reception: in the contract. If we break one of them, your next month is free.</p>
        </div>
        <article className="pr__panel pr__promise">
          <p className="pr__ghost m-text-3" aria-hidden="true" style={{ '--len': "4" } as CSSProperties}>Room</p>
          <div className="pr__body">
            <p className="pr__num m-text-7">(1)</p>
            <h3 className="pr__name m-text-6">Room</h3>
            <p className="m-text">From a 15 sq ft locker to a 150 sq ft garage, every unit 2.4 m high and swept clean. Outgrow yours or shrink it and we move everything across for free, the same week.</p>
          </div>
          <p className="pr__note m-text-5">Most people book one size too big. Ask us first.</p>
        </article>
        <figure className="pr__panel pr__pill">
          <img src="https://images.unsplash.com/photo-1748282291775-22810ba98512?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGVyc29uJTIwY2FycnlpbmclMjBib3h8ZW58MXwxfHx8MTc5MTQ0MzY5OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=970&q=60" alt="A man standing among moving boxes with a cardboard box over his head" width="1600" height="2400" loading="lazy" />
        </figure>
        <article className="pr__panel pr__promise">
          <p className="pr__ghost m-text-3" aria-hidden="true" style={{ '--len': "5" } as CSSProperties}>Reach</p>
          <div className="pr__body">
            <p className="pr__num m-text-7">(2)</p>
            <h3 className="pr__name m-text-6">Reach</h3>
            <p className="m-text">Open every hour of every day. Your phone opens the gate, the lift and your own door. Drive-up bays sit beside the loading doors, with flat trolleys waiting.</p>
          </div>
          <p className="pr__note m-text-5">Kerb to unit in four minutes. We timed it with a sofa.</p>
        </article>
        <figure className="pr__panel pr__corridor">
          <img src="https://images.unsplash.com/photo-1770720086655-22f3d1205dc2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c3RvcmFnZSUyMHVuaXR8ZW58MXwwfHx8MTc5MTQ0MzY5OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1330&q=60" alt="A long, brightly lit corridor of yellow storage unit doors" width="1600" height="1067" loading="lazy" />
        </figure>
        <article className="pr__panel pr__promise">
          <p className="pr__ghost m-text-3" aria-hidden="true" style={{ '--len': "6" } as CSSProperties}>Return</p>
          <div className="pr__body">
            <p className="pr__num m-text-7">(3)</p>
            <h3 className="pr__name m-text-6">Return</h3>
            <p className="m-text">Pay by the month and leave with fourteen days' notice. No deposit, no admin fee, and your last month is charged to the day you hand back access.</p>
          </div>
          <p className="pr__note m-text-5">Most people stay eight months. Some stay eight years.</p>
        </article>
      </div>
    </section>
  );
}
