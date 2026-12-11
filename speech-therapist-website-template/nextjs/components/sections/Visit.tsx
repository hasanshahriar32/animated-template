/** visit: a held stage: four step cards stack up one over another while the heading words light in turn (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" className="visit" data-8b-section="visit">
      <div className="visit__panel">
        <div className="visit__track">
          <div className="visit__stage l-wrap">
            <div className="visit__copy">
              <h2 className="visit__title m-text-2">We <span className="visit__w">talk</span>, <span className="visit__w">play</span>, <span className="visit__w">plan</span> and <span className="visit__w">practise</span>.</h2>
              <p className="visit__lead m-text-5">From the first phone call to the weekly routine, here's what happens and how much of your time each step takes.</p>
            </div>
            <ol className="visit__cards" data-8b-items=":scope > li" data-8b-fixed="4">
              <li className="visit__card m-surface">
                <div className="visit__pic">
                  <img src="https://images.unsplash.com/photo-1758874960809-0a28d83ceb54?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bW90aGVyJTIwcGhvbmUlMjBjYWxsJTIwc21pbGluZyUyMGtpdGNoZW58ZW58MXwwfHx8MTc5MTU2NzkxNnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" width="3840" height="2160" alt="A mother and her young daughter chatting over breakfast at the kitchen table" loading="lazy" style={{ objectPosition: "60% 50%" }} />
                </div>
                <div className="visit__body">
                  <p className="visit__step m-badge-2">Step 1 · 15 minutes</p>
                  <h3 className="m-text-3">A free call</h3>
                  <p className="m-text">Tell us what you've noticed. We'll say honestly whether to wait and watch or book an assessment, and nobody will chase you either way.</p>
                </div>
              </li>
              <li className="visit__card m-surface">
                <div className="visit__pic">
                  <img src="https://images.unsplash.com/photo-1728138127500-fb73c1313f76?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3BlZWNoJTIwdGhlcmFweSUyMGNoaWxkfGVufDF8MHx8fDE3OTE1Njc2NTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="3481" height="2320" alt="A therapist and a parent at a small table with a girl, looking at a picture book together" loading="lazy" style={{ objectPosition: "70% 50%" }} />
                </div>
                <div className="visit__body">
                  <p className="visit__step m-badge-2">Step 2 · 75 minutes</p>
                  <h3 className="m-text-3">A play-based assessment</h3>
                  <p className="m-text">On the floor with toys, books and bubbles while we listen and watch. You stay in the room the whole time.</p>
                </div>
              </li>
              <li className="visit__card m-surface">
                <div className="visit__pic">
                  <img src="https://images.unsplash.com/photo-1683921045416-3c511862e8de?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fG5vdGVib29rJTIwaGFuZHdyaXRpbmclMjBwbGFubmVyJTIwZGVza3xlbnwxfDB8fHwxNzkxNTY3OTE3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="5701" height="3801" alt="A blank spiral notepad and a pencil on a pale desk" loading="lazy" />
                </div>
                <div className="visit__body">
                  <p className="visit__step m-badge-2">Step 3 · within a week</p>
                  <h3 className="m-text-3">A plan you can read</h3>
                  <p className="m-text">Two or three goals in plain English, how we'll work on them, and what "better" will look like at home.</p>
                </div>
              </li>
              <li className="visit__card m-surface">
                <div className="visit__pic">
                  <img src="https://images.unsplash.com/photo-1728138240695-54ebc33215f2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3BlZWNoJTIwdGhlcmFweSUyMGNoaWxkfGVufDF8MHx8fDE3OTE1Njc2NTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="3481" height="2320" alt="A therapist sitting on a low chair playing with a little boy and a stacking toy" loading="lazy" style={{ objectPosition: "35% 50%" }} />
                </div>
                <div className="visit__body">
                  <p className="visit__step m-badge-2">Step 4 · every week</p>
                  <h3 className="m-text-3">Sessions, then ten minutes a day</h3>
                  <p className="m-text">Forty-five minutes with the same therapist, plus a short game for each day. We review the plan every six sessions.</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
