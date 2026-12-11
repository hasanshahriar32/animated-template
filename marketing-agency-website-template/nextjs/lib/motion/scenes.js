// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:signals
  motionKit.scene("signals", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    document.querySelector("#signals .signals__dial").append(...Array.from({ length: 6 }, (_, i) => make("span", { class: "signals__tick", style: `transform: rotate(${["-38","-24","-12","30","-56","46"][i]}deg)` })));
    { const targets = ["#signals .signals__list > li:nth-of-type(1)", "#signals .signals__dial > span:nth-child(1)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#signals .signals__list > li:nth-of-type(1)"), "0% 50%", "100% 50%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
    { const targets = ["#signals .signals__list > li:nth-of-type(2)", "#signals .signals__dial > span:nth-child(2)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#signals .signals__list > li:nth-of-type(2)"), "0% 50%", "100% 50%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
    { const targets = ["#signals .signals__list > li:nth-of-type(3)", "#signals .signals__dial > span:nth-child(3)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#signals .signals__list > li:nth-of-type(3)"), "0% 50%", "100% 50%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
    { const targets = ["#signals .signals__list > li:nth-of-type(4)", "#signals .signals__dial > span:nth-child(4)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#signals .signals__list > li:nth-of-type(4)"), "0% 50%", "100% 50%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
    { const targets = ["#signals .signals__list > li:nth-of-type(5)", "#signals .signals__dial > span:nth-child(5)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#signals .signals__list > li:nth-of-type(5)"), "0% 50%", "100% 50%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
    { const targets = ["#signals .signals__list > li:nth-of-type(6)", "#signals .signals__dial > span:nth-child(6)"].map(s => document.querySelector(s)); motionKit.track(document.querySelector("#signals .signals__list > li:nth-of-type(6)"), "0% 50%", "100% 50%", p => targets.forEach(t => t.classList.toggle("is-active", p > 0 && p < 1))); }
  });

  // scene-script:field
  motionKit.scene("field", () => {
    const section = document.getElementById("field");
    const head = section.querySelector(".field__head");
    const stage = section.querySelector(".field__stage");
    const shards = [...section.querySelectorAll(".field__shard")];
    motionKit.measure(() => {
      motionKit.set(section, { "--field-stage-top": head.offsetTop + head.offsetHeight + parseFloat(getComputedStyle(head).marginBottom) + "px" });
      const s = motionKit.box(stage);
      shards.forEach(shard => {
        const r = motionKit.box(shard);
        motionKit.set(shard, { "--field-piece-x": (s.x + s.w / 2 - (r.x + r.w / 2)) * 0.92 + "px", "--field-piece-y": (s.y + s.h / 2 - (r.y + r.h / 2)) * 0.92 + "px" });
      });
    });
  });

  // scene-script:voices
  motionKit.scene("voices", () => {
    const section = document.getElementById("voices");
    const pin = section.querySelector(".voices__pin");
    const track = section.querySelector(".voices__track");
    const cards = [...section.querySelectorAll(".voices__card")];
    motionKit.measure(() => {
      const style = getComputedStyle(pin);
      const inner = pin.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      motionKit.set(section, { "--voices-travel": Math.max(0, track.scrollWidth - inner) + "px" });
      const view = document.documentElement.clientWidth;
      cards.forEach(card => {
        const box = motionKit.box(card);
        const start = box.x - view, end = box.x + box.w - view * 0.97;
        const passed = Math.min(1, Math.max(0, -start / (end - start)));
        motionKit.set(card, { "--voices-tint-start": start + "px", "--voices-tint-end": end + "px", "--voices-tint-hold": 30 * (1 - passed) ** 3 + "%" });
      });
    });
  });
}
