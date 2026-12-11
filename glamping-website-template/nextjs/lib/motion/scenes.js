// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const section = document.getElementById("opening");
    const fgDrift = section.querySelector(".op__fg .op__drift"), fgImg = fgDrift.querySelector("img");
    const title = section.querySelector(".op__title"), titleWrap = section.querySelector(".op__title-wrap");
    const ratio = (+fgImg.getAttribute("width") || 4) / (+fgImg.getAttribute("height") || 3);
    const shape = [[0, .725], [.152, .725], [.152, .566], [.837, .376], [.837, .66], [1, .66], [1, 1], [0, 1]];
    motionKit.measure(() => {
      const w = fgDrift.offsetWidth, h = fgDrift.offsetHeight;
      const [px, py] = getComputedStyle(fgImg).objectPosition.split(" ").map(v => parseFloat(v) / 100);
      const rw = Math.max(w, h * ratio), rh = rw / ratio;
      const ox = (w - rw) * (isNaN(px) ? .5 : px), oy = (h - rh) * (isNaN(py) ? 0 : py);
      const points = shape.map(([u, v]) => [ox + u * rw, oy + v * rh]);
      const coverTopAt = x => {
        let top = Infinity;
        for (let i = 0; i < points.length - 1; i++) {
          const [x1, y1] = points[i], [x2, y2] = points[i + 1];
          if (x2 === x1 || y1 > h * .99 || y2 > h * .99) continue;
          if (x < Math.min(x1, x2) || x > Math.max(x1, x2)) continue;
          top = Math.min(top, y1 + (y2 - y1) * (x - x1) / (x2 - x1));
        }
        return top === Infinity ? h : top;
      };
      const scale = parseFloat(getComputedStyle(section).getPropertyValue("--op-drift-s")) || 1;
      const left = titleWrap.offsetLeft + title.offsetLeft, top = titleWrap.offsetTop + title.offsetTop, width = title.offsetWidth;
      let lowest = 0;
      for (let k = 0; k <= 10; k++) lowest = Math.max(lowest, coverTopAt(left - 60 + (width + 120) * k / 10));
      motionKit.set(fgDrift, { "clip-path": "polygon(" + points.map(([x, y]) => x.toFixed(1) + "px " + y.toFixed(1) + "px").join(", ") + ")" });
      motionKit.set(section, { "--opening-sink": Math.max(0, h / 2 + (lowest - h / 2) * scale - top + 24) + "px", "--opening-fg": "visible" });
    });
  });

  // scene-script:ridges
  motionKit.scene("ridges", () => {
    { const stage = document.querySelector("#ridges .ridges__stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "ridges-stage-room"; space.className = "ridges-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
  });

  // scene-script:stays
  motionKit.scene("stays", () => {
    const stays = [...document.querySelectorAll("#stays .stay")].map(stay => [stay, stay.querySelector(".stay__card")]);
    motionKit.measure(() => stays.forEach(([stay, card]) => motionKit.set(stay, { "--stays-x": stay.offsetWidth - card.offsetWidth - 56 + "px" })));
  });

  // scene-script:night
  motionKit.scene("night", () => {
    const section = document.getElementById("night");
    const ground = section.querySelector(".night__ground");
    const moments = [...section.querySelectorAll(".moment")];
    if (!moments.length) return;
    const colors = moments.map(m => getComputedStyle(m).backgroundColor);
    const inks = moments.map(m => getComputedStyle(m).color);
    section.classList.add("is-sky");
    const clamp = t => Math.min(1, Math.max(0, t));
    const mix = (from, to, t) => "color-mix(in srgb, " + to + " " + t * 100 + "%, " + from + ")";
    let marks = [];
    motionKit.measure(() => { marks = moments.map(m => m.getBoundingClientRect().top + scrollY); });
    motionKit.track(section, "top bottom", "bottom top", () => {
      const y = scrollY + innerHeight * .5;
      let color = colors[0], ink = inks[0];
      for (let i = 1; i < moments.length; i++) {
        const start = marks[i] - innerHeight * .2, end = marks[i] + innerHeight * .1;
        if (y <= start) break;
        const t = clamp((y - start) / (end - start));
        color = mix(colors[i - 1], colors[i], t);
        ink = mix(inks[i - 1], inks[i], clamp((t - .42) / .16));
      }
      motionKit.set(ground, { "background-color": color });
      motionKit.set(section, { color: ink });
    });
  });
}
