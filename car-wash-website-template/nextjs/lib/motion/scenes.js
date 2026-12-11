// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:inside
  motionKit.scene('inside', () => {
    const section = document.getElementById('inside');
    const rail = section.querySelector('.inside__rail');
    const track = section.querySelector('.inside__track');
    motionKit.measure(() => motionKit.set(section, { '--track-run': `${Math.max(0, track.scrollWidth - rail.clientWidth)}px` }));
  });

  // scene-script:protect
  motionKit.scene('protect', () => {
    const coats = [...document.querySelector('#protect .protect__coats').children];
    motionKit.measure(() => coats.forEach((coat, i) => motionKit.set(coat, { '--protect-coat-y': `${coats[0].offsetTop - coat.offsetTop + i * 14}px` })));
  });

  // scene-script:method
  motionKit.scene("method", () => {
    { const targets = ["#method .method__steps > li:nth-of-type(1)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .method__steps > li:nth-of-type(1)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-current", p > 0 && p < 1))); }
    { const targets = ["#method .method__steps > li:nth-of-type(2)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .method__steps > li:nth-of-type(2)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-current", p > 0 && p < 1))); }
    { const targets = ["#method .method__steps > li:nth-of-type(3)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .method__steps > li:nth-of-type(3)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-current", p > 0 && p < 1))); }
    { const targets = ["#method .method__steps > li:nth-of-type(4)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .method__steps > li:nth-of-type(4)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-current", p > 0 && p < 1))); }
    { const targets = ["#method .method__steps > li:nth-of-type(5)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .method__steps > li:nth-of-type(5)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-current", p > 0 && p < 1))); }
  });
}
