// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:day-track
  motionKit.scene("day-track", () => {
  const section = document.getElementById("day");
    const track = section.querySelector(".dy-track");
    const room = document.createElement("div");
    room.className = "dy-room";
    section.before(room);
    room.append(section);
    motionKit.measure(() => motionKit.set(room, { "--day-distance": Math.max(1, track.scrollWidth - innerWidth) + "px" }));
  });

  // scene-script:promises-dial
  motionKit.scene("promises-dial", () => {
    { const targets = ["#promises .pr-list > li:nth-of-type(1)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#promises .pr-list > li:nth-of-type(1)"), "0% 58%", "100% 42%", p => targets.forEach(t => t.classList.toggle("is-on", p > 0 && p < 1))); }
    { const targets = ["#promises .pr-list > li:nth-of-type(2)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#promises .pr-list > li:nth-of-type(2)"), "0% 58%", "100% 42%", p => targets.forEach(t => t.classList.toggle("is-on", p > 0 && p < 1))); }
    { const targets = ["#promises .pr-list > li:nth-of-type(3)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#promises .pr-list > li:nth-of-type(3)"), "0% 58%", "100% 42%", p => targets.forEach(t => t.classList.toggle("is-on", p > 0 && p < 1))); }
    { const targets = ["#promises .pr-list > li:nth-of-type(4)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#promises .pr-list > li:nth-of-type(4)"), "0% 58%", "100% 42%", p => targets.forEach(t => t.classList.toggle("is-on", p > 0 && p < 1))); }
    { const targets = ["#promises .pr-list > li:nth-of-type(5)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#promises .pr-list > li:nth-of-type(5)"), "0% 58%", "100% 42%", p => targets.forEach(t => t.classList.toggle("is-on", p > 0 && p < 1))); }
    { const targets = ["#promises .pr-list > li:nth-of-type(6)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#promises .pr-list > li:nth-of-type(6)"), "0% 58%", "100% 42%", p => targets.forEach(t => t.classList.toggle("is-on", p > 0 && p < 1))); }
  });

  // scene-script:recipes-deal
  motionKit.scene("recipes-deal", () => {
  const grid = document.querySelector("#recipes .rc-grid");
    const cards = [...grid.querySelectorAll(".rc-card")];
    motionKit.measure(() => {
      const first = cards[0];
      const oneColumn = Math.abs(cards[cards.length - 1].offsetLeft - first.offsetLeft) < 2;
      cards.forEach((card, index) => motionKit.set(card, {
        "--recipes-x": (oneColumn ? 0 : grid.clientWidth / 2 - (card.offsetLeft - grid.offsetLeft + card.offsetWidth / 2)) + "px",
        "--recipes-y": first.offsetTop - card.offsetTop + index * 8 + "px"
      }));
    });
  });

  // scene-script:contact-open
  motionKit.scene("contact-open", () => {
  const section = document.getElementById("contact");
    const slip = section.querySelector(".ct-slip");
    const ground = slip.querySelector(".ct-slip__ground");
    motionKit.measure(() => motionKit.set(ground, {
      "--contact-x": -slip.offsetLeft + "px",
      "--contact-y": -slip.offsetTop + "px",
      "--contact-sx": section.clientWidth / slip.offsetWidth,
      "--contact-sy": section.clientHeight / slip.offsetHeight
    }));
  });
}
