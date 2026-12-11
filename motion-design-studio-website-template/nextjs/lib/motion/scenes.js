// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:practice-deal
  motionKit.scene("practice-deal", () => {
    const cards = [...document.querySelectorAll('#practice .pr-card')];
    motionKit.measure(() => cards.forEach((card, i) => motionKit.set(card, {
      '--practice-x': cards[0].offsetLeft - card.offsetLeft + i * 12 + 'px',
      '--practice-y': cards[0].offsetTop - card.offsetTop + i * 10 + 'px'
    })));
  });

  // scene-script:work-index
  motionKit.scene("work-index", () => {
    const titles = [...document.querySelectorAll('#work .wk-title')];
    const range = document.createRange();
    const inkAt = (title, axis) => { title.style.setProperty('--wdth', axis); range.selectNodeContents(title); return range.getBoundingClientRect().width; };
    motionKit.measure(() => titles.forEach(title => {
      const narrow = inkAt(title, 75), middle = inkAt(title, 100), wide = inkAt(title, 150);
      title.style.removeProperty('--wdth');
      motionKit.set(title, { '--work-narrow': narrow / wide, '--work-middle': middle / wide });
    }));
  });

  // scene-script:method-timeline
  motionKit.scene("method-timeline", () => {
    const section = document.getElementById('method');
    const steps = [...section.querySelectorAll('.mt-step')];
    let centres = [], run = 0, live = -1;
    motionKit.measure(() => {
      centres = steps.map(step => step.offsetLeft + step.offsetWidth / 2);
      run = Math.max(0, centres[centres.length - 1] - centres[0]);
      motionKit.set(section, { '--mt-run': run + 'px' });
    });
    motionKit.track(section, 'top 0%', 'bottom 100%', progress => {
      const x = centres[0] + progress * run;
      const best = centres.reduce((near, c, i) => Math.abs(c - x) < Math.abs(centres[near] - x) ? i : near, 0);
      if (best === live) return;
      live = best;
      steps.forEach((step, i) => step.classList.toggle('is-live', i === best));
    });
  });

  // scene-script:studio-register
  motionKit.scene("studio-register", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    const copy = (element, deep, attrs = {}) => { const el = element.cloneNode(deep); for (const [k, v] of Object.entries(attrs)) v == null ? el.removeAttribute(k) : el.setAttribute(k, v); return el; };
    document.querySelector("#studio .st-room").append(make("div", { class: "st-ground", "aria-hidden": "true" }));
    { const parent = document.querySelector("#studio .st-room"); parent.append(...Array.from({ length: 4 }, (_, i) => make("div", { class: "st-col", "aria-hidden": "true", style: `clip-path: inset(0% ${75 - 25 * i}% 0% ${25 * i}%)` }, copy(parent.querySelector(":scope > img:nth-of-type(1)"), false, { "class": "st-col__img", "alt": "" })))); }
  });
}
