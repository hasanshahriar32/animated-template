// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:method
  motionKit.scene("method", () => {
    { const targets = ["#method .mt-steps > li:nth-of-type(1)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .mt-steps > li:nth-of-type(1)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
    { const targets = ["#method .mt-steps > li:nth-of-type(2)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .mt-steps > li:nth-of-type(2)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
    { const targets = ["#method .mt-steps > li:nth-of-type(3)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .mt-steps > li:nth-of-type(3)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
    { const targets = ["#method .mt-steps > li:nth-of-type(4)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#method .mt-steps > li:nth-of-type(4)"), "0% 62%", "100% 62%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
  });

  // scene-script:projects
  motionKit.scene("projects", () => {
    const section = document.getElementById('projects');
    const track = section.querySelector('.pj-track');
    motionKit.measure(() => motionKit.set(section, { '--pj-len': Math.max(0, track.scrollWidth - window.innerWidth) + 'px' }));
  });
}
