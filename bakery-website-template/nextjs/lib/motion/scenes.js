// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:scissor
  motionKit.scene("scissor", () => {
    const copy = (element, deep, attrs = {}) => { const el = element.cloneNode(deep); for (const [k, v] of Object.entries(attrs)) v == null ? el.removeAttribute(k) : el.setAttribute(k, v); return el; };
    document.querySelectorAll("#reviews > .rv__band > .rv__track").forEach((parent, i) => parent.append(copy(parent.querySelector(":scope > ul:nth-of-type(1)"), true, { "aria-hidden": "true", "data-8b-items": null })));
  });

  // scene-script:oven-dial
  motionKit.scene("oven-dial", () => {
    const section = document.getElementById("oven");
    const items = [...section.querySelectorAll(".ov__item")];
    const ranges = items.map(item => { const range = document.createRange(); range.selectNodeContents(item); return range; });
    const zero = () => items.map(() => 0), offsets = zero(), narrow = zero(), half = zero(), full = zero();
    const written = { "--ov-k": [], "--ov-q": [], "--ov-s": [] };
    const steps = 20;
    let viewport = innerHeight, origin = 0;
    const write = (i, name, value) => {
      if (written[name][i] === value) return;
      written[name][i] = value;
      items[i].style.setProperty(name, value);
    };
    const width = (i, t) => narrow[i] * (1 - t) * (1 - 2 * t) + 4 * half[i] * t * (1 - t) + full[i] * t * (2 * t - 1);
    const update = () => {
      const top = origin - scrollY, middle = viewport * .5, reach = viewport * .34;
      items.forEach((item, i) => {
        const d = Math.max(0, 1 - Math.abs(top + offsets[i] - middle) / reach);
        const k = d * d * (3 - 2 * d), q = Math.round(k * steps) / steps;
        write(i, "--ov-k", k.toFixed(2));
        write(i, "--ov-q", q.toFixed(2));
        write(i, "--ov-s", (width(i, k) / width(i, q)).toFixed(4));
      });
    };
    motionKit.measure(() => {
      section.removeAttribute("data-dial");
      viewport = innerHeight;
      const base = section.getBoundingClientRect().top;
      origin = Math.round(base + scrollY);
      const boxes = items.map(item => item.getBoundingClientRect());
      ranges.forEach((range, i) => { full[i] = range.getBoundingClientRect().width; });
      boxes.forEach((box, i) => {
        offsets[i] = box.top - base + box.height / 2;
        items[i].style.setProperty("--ov-h", box.height.toFixed(2) + "px");
        write(i, "--ov-s", "1");
        write(i, "--ov-q", "0.00");
      });
      section.setAttribute("data-dial", "");
      ranges.forEach((range, i) => { narrow[i] = range.getBoundingClientRect().width; });
      items.forEach((item, i) => write(i, "--ov-q", "0.50"));
      ranges.forEach((range, i) => { half[i] = range.getBoundingClientRect().width; });
      items.forEach((item, i) => { if (!(narrow[i] > 0 && half[i] > 0 && full[i] > 0)) narrow[i] = half[i] = full[i] = 1; });
      update();
    });
    motionKit.track(section, "top bottom", "bottom top", update);
  });

  // scene-script:deal
  motionKit.scene("deal", () => {
    const fan = document.querySelector("#steps .st__fan");
    const cards = [...fan.querySelectorAll(".st__card")];
    motionKit.measure(() => cards.forEach(card => motionKit.set(card, { "--steps-deal-x": fan.offsetWidth / 2 - (card.offsetLeft + card.offsetWidth / 2) + "px" })));
  });

  // scene-script:stickers
  motionKit.scene("stickers", () => {
    const section = document.getElementById("why");
    const mark = section.querySelector(".wy__mark");
    const stickers = [...section.querySelectorAll(".wy__sticker")];
    motionKit.measure(() => stickers.forEach(el => motionKit.set(el, {
      "--why-from-x": mark.offsetLeft + mark.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2) + "px",
      "--why-from-y": mark.offsetTop + mark.offsetHeight / 2 - (el.offsetTop + el.offsetHeight / 2) + "px"
    })));
  });

  // scene-script:frame
  motionKit.scene("frame", () => {
    const section = document.getElementById("cakes");
    const frame = section.querySelector(".ck__frame");
    const fill = section.querySelector(".ck__fill");
    const card = section.querySelector(".ck__card");
    const around = section.querySelectorAll(".ck__quote, .ck__platter");
    motionKit.measure(() => {
      motionKit.set(fill, {
        "--cakes-tight-top": card.offsetTop - 18 + "px",
        "--cakes-tight-left": card.offsetLeft - 18 + "px",
        "--cakes-tight-right": frame.offsetWidth - card.offsetLeft - card.offsetWidth - 18 + "px",
        "--cakes-tight-bottom": frame.offsetHeight - card.offsetTop - card.offsetHeight - 18 + "px"
      });
      around.forEach(el => motionKit.set(el, {
        "--cakes-from-x": (card.offsetLeft + card.offsetWidth / 2 - (el.offsetLeft + el.offsetWidth / 2)) * .8 + "px",
        "--cakes-from-y": (card.offsetTop + card.offsetHeight / 2 - (el.offsetTop + el.offsetHeight / 2)) * .8 + "px"
      }));
    });
  });
}
