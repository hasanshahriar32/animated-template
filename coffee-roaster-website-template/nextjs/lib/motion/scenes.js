// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:beans
  motionKit.scene("beans", () => {
    const wide = matchMedia("(min-width: 1024px)");
    document.querySelectorAll("#beans .beans__row").forEach(row => {
      motionKit.track(row, "top 50%", "bottom 50%", p => { if (wide.matches) row.classList.toggle("is-current", p > 0 && p < 1); });
      motionKit.track(row, "top 42%", "bottom 42%", p => { if (!wide.matches) row.classList.toggle("is-current", p > 0 && p < 1); });
    });
  });

  // scene-script:refills
  motionKit.scene("refills", () => {
    const tin = document.querySelector("#refills .refills__tin"), lid = document.querySelector("#refills .refills__lid");
    motionKit.measure(() => {
      const distance = lid.offsetLeft - tin.offsetLeft;
      motionKit.set(lid, { "--refills-travel": `${distance}px`, "--refills-turn": `${-(distance / (lid.offsetWidth / 2)) * 180 / Math.PI}deg` });
    });
  });

  // scene-script:people
  motionKit.scene("people", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    const copy = (element, deep, attrs = {}) => { const el = element.cloneNode(deep); for (const [k, v] of Object.entries(attrs)) v == null ? el.removeAttribute(k) : el.setAttribute(k, v); return el; };
    if (matchMedia("(min-width: 700px)").matches) {
      { const parent = document.querySelector("#people .people__photo"); parent.append(...Array.from({ length: 4 }, (_, i) => make("div", { class: "people__slat", "aria-hidden": "true", style: `clip-path: inset(0% ${75 - 25 * i}% 0% ${25 * i}%)` }, copy(parent.querySelector(":scope > img:nth-of-type(1)"), false, { "alt": "" })))); }
    } else {
      { const parent = document.querySelector("#people .people__photo"); parent.append(...Array.from({ length: 3 }, (_, i) => make("div", { class: "people__slat", "aria-hidden": "true", style: `clip-path: inset(0% ${66.6667 - 33.3334 * i}% 0% ${33.3334 * i}%)` }, copy(parent.querySelector(":scope > img:nth-of-type(1)"), false, { "alt": "" })))); }
    }
  });
}
