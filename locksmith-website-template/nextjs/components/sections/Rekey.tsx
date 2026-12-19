/** rekey: a two-column sorter: rekey or replace, with prices and six situations that slide into their column (animation: scene:rekey) */
export default function Rekey() {
  return (
    <section id="rekey" data-8b-section="rekey">
      <div className="wrap rk-head">
        <h2 className="m-text-3">Rekey or replace?</h2>
        <p className="m-text-6">Most people don't need new locks. This is how we decide, before we quote.</p>
      </div>
      <div className="wrap rk-board">
        <div className="rk-col">
          <h3 className="m-text-5">Rekey</h3>
          <p className="m-text-2">From $95 for the first lock, $35 for each one after</p>
        </div>
        <div className="rk-col">
          <h3 className="m-text-5">Replace</h3>
          <p className="m-text-2">From $180, lock supplied and fitted</p>
        </div>
        <ul className="rk-list" data-8b-items="">
          <li className="rk-case m-surface" data-side="rekey">
            <p className="m-text-6">You've just moved in and don't know who has keys.</p>
          </li>
          <li className="rk-case m-surface-2" data-side="replace">
            <p className="m-text-6">The lock is damaged, stiff, or was forced.</p>
          </li>
          <li className="rk-case m-surface" data-side="rekey">
            <p className="m-text-6">A key went missing, but the lock still works fine.</p>
          </li>
          <li className="rk-case m-surface-2" data-side="replace">
            <p className="m-text-6">Your insurer asks for a higher-rated deadlock.</p>
          </li>
          <li className="rk-case m-surface" data-side="rekey">
            <p className="m-text-6">A tenant, a cleaner or an ex still has a copy.</p>
          </li>
          <li className="rk-case m-surface-2" data-side="replace">
            <p className="m-text-6">You want a keypad or a smart lock on the door.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
