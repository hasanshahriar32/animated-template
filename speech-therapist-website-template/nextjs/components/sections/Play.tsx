/** play: four play photos with a caption each */
export default function Play() {
  return (
    <section id="play" className="play" data-8b-section="play">
      <div className="l-wrap play__grid">
        <div className="play__head l-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="92%">Play is the method, not the reward.</h2>
          <p className="m-text-5" data-8b-motion="rise" data-8b-enter="92%">Children talk most when they're busy having fun. Every game in our playrooms is chosen for the sounds and words it makes easy.</p>
        </div>
        <ul className="play__list" data-8b-items=":scope > li">
          <li className="play__item play__item--a">
            <div className="play__pic" data-8b-motion="frame">
              <img src="https://images.unsplash.com/photo-1731922071636-ad7eff642658?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGFuZCUyMHB1cHBldCUyMGNoaWxkfGVufDF8MHx8fDE3OTE1Njc5MTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" width="6502" height="4336" alt="A teal sock puppet with googly eyes against an orange wall" loading="lazy" />
            </div>
            <p className="play__cap m-text-4" data-8b-motion="rise" data-8b-enter="92%"><b>Sock puppets.</b> Taking turns — my go, your go — without anyone being told to.</p>
          </li>
          <li className="play__item play__item--b">
            <div className="play__pic" data-8b-motion="frame">
              <img src="https://images.unsplash.com/photo-1633104317310-97e79f474285?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHRvZGRsZXIlMjB0b3lzJTIwY29sb3JmdWx8ZW58MXwwfHx8MTc5MTU2NzcxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="4445" height="2959" alt="A toy telephone with a smiling face beside a toy truck" loading="lazy" style={{ objectPosition: "35% 50%" }} />
            </div>
            <p className="play__cap m-text-4" data-8b-motion="rise" data-8b-enter="92%"><b>A toy phone.</b> First conversations, with no pressure to look at anyone.</p>
          </li>
          <li className="play__item play__item--c">
            <div className="play__pic" data-8b-motion="frame">
              <img src="https://images.unsplash.com/photo-1779117864334-0ca453940e1c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2hpbGQlMjBibG93aW5nJTIwYnViYmxlc3xlbnwxfDF8fHwxNzkxNTY3NjYwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=460&amp;q=60" width="5152" height="7728" alt="A toddler in a pink jumper blowing bubbles outdoors" loading="lazy" style={{ objectPosition: "50% 30%" }} />
            </div>
            <p className="play__cap m-text-4" data-8b-motion="rise" data-8b-enter="92%"><b>Bubbles.</b> Round lips for "oo" and "w", and a very good reason to say "more".</p>
          </li>
          <li className="play__item play__item--d">
            <div className="play__pic" data-8b-motion="frame">
              <img src="https://images.unsplash.com/photo-1713942590283-59867d5e3f8d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZmF0aGVyJTIwcmVhZGluZyUyMHRvJTIwdG9kZGxlcnxlbnwxfDB8fHwxNzkxNTY3OTIyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" width="6000" height="4000" alt="A mother and her little boy lying in a play tent, laughing over a picture book" loading="lazy" style={{ objectPosition: "50% 40%" }} />
            </div>
            <p className="play__cap m-text-4" data-8b-motion="rise" data-8b-enter="92%"><b>Den reading.</b> Naming, pointing and waiting for the next page.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
