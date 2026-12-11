// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:cross
  motionKit.scene("cross", () => {
    const copy = (element, deep, attrs = {}) => { const el = element.cloneNode(deep); for (const [k, v] of Object.entries(attrs)) v == null ? el.removeAttribute(k) : el.setAttribute(k, v); return el; };
    { const parent = document.querySelector("#reviews .reviews__band--a > .reviews__track"); parent.append(...Array.from({ length: 4 }, (_, i) => copy(parent.querySelector(`:scope > li:nth-of-type(${1 + i})`), true, { "aria-hidden": "true" }))); }
    { const parent = document.querySelector("#reviews .reviews__band--b > .reviews__track"); parent.append(...Array.from({ length: 4 }, (_, i) => copy(parent.querySelector(`:scope > li:nth-of-type(${1 + i})`), true, { "aria-hidden": "true" }))); }
    const section = document.getElementById("reviews"), bands = section.querySelectorAll(".reviews__band");
    if (bands.length > 1) motionKit.measure(() => motionKit.set(section, { "--reviews-half": `${(bands[1].offsetTop + bands[1].offsetHeight / 2 - bands[0].offsetTop - bands[0].offsetHeight / 2) / 2}px` }));
  });

  // scene-script:peel
  motionKit.scene("peel", () => {
    const cards = [...document.querySelectorAll("#questions .q")].map(block => [block.querySelector(".q__card"), block.querySelector(".q__phrase")]).filter(([card, phrase]) => card && phrase);
    motionKit.measure(() => cards.forEach(([card, phrase]) => {
      const c = card.getBoundingClientRect(), p = phrase.getBoundingClientRect();
      motionKit.set(card, { "--questions-clip": `${p.top - c.top}px ${c.right - p.right}px ${c.bottom - p.bottom}px ${p.left - c.left}px round ${getComputedStyle(phrase).borderTopLeftRadius}` });
    }));
  });

  // scene-script:fan
  motionKit.scene("fan", () => {
    const plans = [...document.querySelectorAll("#club .plan")], middle = Math.floor(plans.length / 2);
    const centre = plan => ({ x: plan.offsetLeft + plan.offsetWidth / 2, y: plan.offsetTop + plan.offsetHeight / 2 });
    motionKit.measure(() => plans.forEach((plan, index) => {
      const to = centre(plans[middle]), from = centre(plan);
      motionKit.set(plan, { "--club-from-x": `${to.x - from.x}px`, "--club-from-y": `${to.y - from.y + (index - middle) * 18}px` });
    }));
  });
}
