import type { CSSProperties } from 'react';

/** help: five cards of what the practice helps with, each showing a child's word today and soon (animation: scene:help) */
export default function Help() {
  return (
    <section id="help" className="help" data-8b-section="help">
      <div className="l-wrap">
        <div className="help__head l-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="92%">What we help with</h2>
          <p className="m-text-5" data-8b-motion="rise" data-8b-enter="92%">The five things parents ask us about most. Each card shows something a child might say today — and the word we're working towards.</p>
        </div>
        <ul className="help__bento" data-8b-items=":scope > li">
          <li className="help__slot help__slot--a" style={{ '--help-div-help-card-translate-from': "-120px", '--help-div-help-card-translate-from-2': "200px", '--help-div-help-card-rotate-from': "-10deg", '--help-div-help-card-translate-from-m': "-36px", '--help-div-help-card-rotate-from-m': "-5deg" } as CSSProperties}>
            <div className="help__card m-surface">
              <div className="help__body">
                <h3 className="m-text-3">First words</h3>
                <p className="help__say"><span className="visually-hidden">Today:</span> <s className="help__was">ba</s> <span className="visually-hidden">Soon:</span> <span className="help__now">ball, please</span></p>
                <p className="help__copy m-text">For toddlers who understand plenty but say little. We build sounds, signs and single words, then put two together.</p>
                <p className="help__age m-text-4">From 18 months to 4 years</p>
              </div>
            </div>
          </li>
          <li className="help__slot help__slot--b" style={{ '--help-div-help-card-translate-from': "140px", '--help-div-help-card-translate-from-2': "260px", '--help-div-help-card-rotate-from': "9deg", '--help-div-help-card-translate-from-m': "42px", '--help-div-help-card-rotate-from-m': "4.5deg" } as CSSProperties}>
            <div className="help__card m-surface">
              <div className="help__body">
                <h3 className="m-text-3">Speech sounds</h3>
                <p className="help__say"><span className="visually-hidden">Today:</span> <s className="help__was">tat</s> <span className="visually-hidden">Soon:</span> <span className="help__now">cat</span></p>
                <p className="help__copy m-text">Sounds swapped, missed or muddled — lisps, "w" for "r", "t" for "k". We train the ear first, then the mouth.</p>
                <p className="help__age m-text-4">From 3 to 11 years</p>
              </div>
              <div className="help__pic">
                <img src="https://images.unsplash.com/photo-1771727683903-e19df9f195fa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2hpbGQlMjBibG93aW5nJTIwYnViYmxlc3xlbnwxfDF8fHwxNzkxNTY3NjYwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="4000" height="6016" alt="A girl in a pink top smiling as she blows a bubble from a wand" loading="lazy" style={{ objectPosition: "50% 35%" }} />
              </div>
            </div>
          </li>
          <li className="help__slot help__slot--c" style={{ '--help-div-help-card-translate-from': "-100px", '--help-div-help-card-translate-from-2': "230px", '--help-div-help-card-rotate-from': "8deg", '--help-div-help-card-translate-from-m': "-30px", '--help-div-help-card-rotate-from-m': "4deg" } as CSSProperties}>
            <div className="help__card m-surface">
              <div className="help__body">
                <h3 className="m-text-3">Stammering</h3>
                <p className="help__say"><span className="visually-hidden">Today:</span> <s className="help__was">I w-w-want</s> <span className="visually-hidden">Soon:</span> <span className="help__now">my go!</span></p>
                <p className="help__copy m-text">Calm, practical help for children who get stuck, repeat or stretch sounds — and for the grown-ups who listen.</p>
                <p className="help__age m-text-4">From 2 to 11 years</p>
              </div>
            </div>
          </li>
          <li className="help__slot help__slot--d" style={{ '--help-div-help-card-translate-from': "60px", '--help-div-help-card-translate-from-2': "290px", '--help-div-help-card-rotate-from': "-9deg", '--help-div-help-card-translate-from-m': "18px", '--help-div-help-card-rotate-from-m': "-4.5deg" } as CSSProperties}>
            <div className="help__card m-surface">
              <div className="help__body">
                <h3 className="m-text-3">Understanding</h3>
                <p className="help__say"><span className="visually-hidden">Today:</span> <s className="help__was">him goed</s> <span className="visually-hidden">Soon:</span> <span className="help__now">he went</span></p>
                <p className="help__copy m-text">For children who find it hard to follow instructions, find the right word or put a sentence in order.</p>
                <p className="help__age m-text-4">From 3 to 11 years</p>
              </div>
            </div>
          </li>
          <li className="help__slot help__slot--e" style={{ '--help-div-help-card-translate-from': "130px", '--help-div-help-card-translate-from-2': "250px", '--help-div-help-card-rotate-from': "11deg", '--help-div-help-card-translate-from-m': "39px", '--help-div-help-card-rotate-from-m': "5.5deg" } as CSSProperties}>
            <div className="help__card m-surface">
              <div className="help__body">
                <h3 className="m-text-3">Sharing and chatting</h3>
                <p className="help__say"><span className="visually-hidden">Today:</span> <s className="help__was">(points)</s> <span className="visually-hidden">Soon:</span> <span className="help__now">look, a digger!</span></p>
                <p className="help__copy m-text">Sharing attention, taking turns and telling you about their day, including support around an autism assessment.</p>
                <p className="help__age m-text-4">From 18 months to 11 years</p>
              </div>
              <div className="help__pic">
                <img src="https://images.unsplash.com/photo-1659352786602-cc3779db6690?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bW90aGVyJTIwY2hpbGQlMjB0YWxraW5nJTIwZmFjZSUyMHRvJTIwZmFjZXxlbnwxfDB8fHwxNzkxNTY3NjcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" width="6192" height="4128" alt="A boy cupping his hand to whisper a secret into his mother's ear" loading="lazy" style={{ objectPosition: "50% 30%" }} />
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
