// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const word = document.querySelector("#opening .opening__word");
    const text = word.querySelector(".opening__word-text");
    const logo = document.querySelector('[data-8b-section="navigation"] .nav__logo');
    motionKit.measure(() => {
      const chip = text.offsetWidth + .28 * parseFloat(getComputedStyle(word).fontSize);
      const inset = Math.max(0, (word.offsetWidth - chip) / 2);
      const target = logo.getBoundingClientRect();
      const scale = target.width / chip;
      motionKit.set(word, {
        "--opening-x": `${target.left - word.offsetLeft - scale * inset}px`,
        "--opening-y": `${target.top - word.offsetTop}px`,
        "--opening-scale": String(scale),
        "--opening-inset": `${inset}px`
      });
    });
  });

  // scene-script:zones
  motionKit.scene("zones", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    const copy = (element, deep, attrs = {}) => { const el = element.cloneNode(deep); for (const [k, v] of Object.entries(attrs)) v == null ? el.removeAttribute(k) : el.setAttribute(k, v); return el; };
    document.querySelector("#zones .zones__water").before(make("div", { class: "zones__dry", "aria-hidden": "true" }, copy(document.querySelector("#zones .zones__water > h2:nth-of-type(1)"), true, { "style": "--len:19" })));
  });

  // scene-script:band
  motionKit.scene("band", () => {
    const run = document.querySelector("#band .band__run");
    const track = run.querySelector(".band__track");
    motionKit.measure(() => motionKit.set(run, { "--travel": `${Math.max(0, track.scrollWidth - document.documentElement.clientWidth)}px` }));
  });

  // scene-script:lessons
  motionKit.scene("lessons", () => {
    const lanes = [...document.querySelectorAll("#lessons .lessons__lane")].map(lane => [lane.querySelector(".lessons__swimmer"), lane.querySelector(".lessons__num")]);
    motionKit.measure(() => lanes.forEach(([swimmer, number]) => {
      const start = number.offsetTop + number.offsetHeight <= swimmer.offsetTop ? 0 : number.offsetLeft + number.offsetWidth + 24;
      motionKit.set(swimmer, { "--lessons-from": `${start - swimmer.offsetLeft}px` });
    }));
  });

  // scene-script:crew
  motionKit.scene("crew", () => {
    const row = document.querySelector("#crew .crew__row");
    const photos = [...row.querySelectorAll(".crew__photo")];
    const frame = document.createElement("span");
    frame.className = "crew__frame";
    frame.setAttribute("aria-hidden", "true");
    row.append(frame);
    motionKit.measure(() => {
      const vars = { width: `${photos[0].offsetWidth}px`, height: `${photos[0].offsetHeight}px` };
      photos.forEach((photo, index) => {
        vars[`--crew-x${index}`] = `${photo.offsetLeft}px`;
        vars[`--crew-y${index}`] = `${photo.offsetTop}px`;
      });
      motionKit.set(frame, vars);
    });
  });
}
