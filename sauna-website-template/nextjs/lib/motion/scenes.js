// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:arrival
  motionKit.scene('arrival', () => {
    const section = document.getElementById('arrival');
    const first = section.querySelector('.op-first');
    motionKit.measure(() => motionKit.set(section, { '--arrival-first': `${first.offsetHeight}px` }));
  });

  // scene-script:day-light
  motionKit.scene("day-light", () => {
    { const targets = ["#day .dy-hours > li:nth-of-type(1)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#day .dy-hours > li:nth-of-type(1)"), "50% 62%", "50% 38%", p => targets.forEach(t => t.classList.toggle("is-now", p > 0 && p < 1))); }
    { const targets = ["#day .dy-hours > li:nth-of-type(2)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#day .dy-hours > li:nth-of-type(2)"), "50% 62%", "50% 38%", p => targets.forEach(t => t.classList.toggle("is-now", p > 0 && p < 1))); }
    { const targets = ["#day .dy-hours > li:nth-of-type(3)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#day .dy-hours > li:nth-of-type(3)"), "50% 62%", "50% 38%", p => targets.forEach(t => t.classList.toggle("is-now", p > 0 && p < 1))); }
    { const targets = ["#day .dy-hours > li:nth-of-type(4)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#day .dy-hours > li:nth-of-type(4)"), "50% 62%", "50% 38%", p => targets.forEach(t => t.classList.toggle("is-now", p > 0 && p < 1))); }
    { const targets = ["#day .dy-hours > li:nth-of-type(5)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#day .dy-hours > li:nth-of-type(5)"), "50% 62%", "50% 38%", p => targets.forEach(t => t.classList.toggle("is-now", p > 0 && p < 1))); }
    { const targets = ["#day .dy-hours > li:nth-of-type(6)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#day .dy-hours > li:nth-of-type(6)"), "50% 62%", "50% 38%", p => targets.forEach(t => t.classList.toggle("is-now", p > 0 && p < 1))); }
  });

  // scene-script:house-slats
  motionKit.scene("house-slats", () => {
    const copy = (element, deep, attrs = {}) => { const el = element.cloneNode(deep); for (const [k, v] of Object.entries(attrs)) v == null ? el.removeAttribute(k) : el.setAttribute(k, v); return el; };
    if (matchMedia("(min-width: 700px)").matches) {
      { const parent = document.querySelector("#house .m-photo"); parent.append(copy(parent.querySelector(":scope > img:nth-of-type(1)"), false, { "alt": "", "aria-hidden": "true", "class": "hs-clone", "style": "mask-image: repeating-linear-gradient(90deg, transparent 0%, transparent 10%, currentcolor 10%, currentcolor 20%); inset: 0px; position: absolute" })); }
    } else {
      { const parent = document.querySelector("#house .m-photo"); parent.append(copy(parent.querySelector(":scope > img:nth-of-type(1)"), false, { "alt": "", "aria-hidden": "true", "class": "hs-clone", "style": "mask-image: repeating-linear-gradient(90deg, transparent 0%, transparent 16.6667%, currentcolor 16.6667%, currentcolor 33.3333%); inset: 0px; position: absolute" })); }
    }
  });

  // scene-script:passes-hours
  motionKit.scene('passes-hours', () => {
    const section = document.getElementById('passes');
    const board = section.querySelector('.ps-board');
    const axis = section.querySelector('.ps-axis');
    const passes = [...section.querySelectorAll('.ps-pass')];
    motionKit.measure(() => motionKit.set(board, { '--passes-travel': `${axis.offsetWidth - 1}px` }));
    let started = false;
    motionKit.track(board, 'top 70%', 'bottom 50%', progress => {
      started ||= progress > 0;
      if (!started) return;
      const hour = 8 + 14 * progress;
      passes.forEach(pass => pass.classList.toggle('is-open', hour >= Number(pass.dataset.from) && hour <= Number(pass.dataset.to)));
    });
  });
}
