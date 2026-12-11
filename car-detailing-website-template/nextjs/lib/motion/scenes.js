// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening-assembly
  motionKit.scene("opening-assembly", () => {
    const frame = document.querySelector("#opening .opening__frame"), img = frame.querySelector(".opening__img");
    const random = (min, max) => min + Math.random() * (max - min);
    const rows = 4;
    let built = 0, layer;
    motionKit.measure(() => {
      const cols = matchMedia("(min-width: 900px)").matches ? 6 : 3;
      if (cols === built) return;
      built = cols;
      layer?.remove();
      layer = document.createElement("div");
      layer.className = "opening__tiles";
      layer.setAttribute("aria-hidden", "true");
      motionKit.set(layer, { "--opening-cols": cols, "--opening-rows": rows });
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const tile = document.createElement("div"), copy = document.createElement("img");
        tile.className = "opening__tile";
        copy.src = img.currentSrc || img.src;
        copy.alt = "";
        copy.decoding = "async";
        motionKit.set(copy, { "--opening-c": c, "--opening-r": r });
        const spread = random(1.25, 2.1), lift = random(0.45, 1.05), drift = random(-1, 1), scale = random(0.3, 0.72), turn = random(-16, 16), delay = random(0, 0.16);
        motionKit.set(tile, {
          "--opening-x": `calc(${(c + 0.5 - cols / 2) * (spread - 1) * 100}% + ${drift * 6}vw)`,
          "--opening-y": `calc(${(r + 0.5 - rows / 2) * (spread - 1) * 100}% - ${lift * 100}vh)`,
          "--opening-s": scale, "--opening-t": `${turn}deg`, "--opening-at": 0.03 + delay
        });
        tile.append(copy);
        layer.append(tile);
      }
      frame.append(layer);
    });
  });

  // scene-script:treatments-focus
  motionKit.scene("treatments-focus", () => {
    const width = element => { const range = document.createRange(); range.selectNodeContents(element); return range.getBoundingClientRect().width; };
    const elements = [...document.querySelectorAll("#treatments .treat__name")];
    motionKit.measure(() => elements.forEach(element => {
      const wide = width(element);
      for (const [name, value] of [["narrow", "75%"], ["mid", "100%"]]) {
        element.style.fontStretch = value;
        motionKit.set(element, { [`--treatments-${name}`]: wide ? width(element) / wide : 1 });
      }
      element.style.fontStretch = "";
    }));
  });

  // scene-script:measure-scan
  motionKit.scene("measure-scan", () => {
    const section = document.getElementById("measure"), list = section.querySelector(".measure__rows");
    motionKit.measure(() => motionKit.set(section, { "--measure-scan-from": `${list.offsetTop}px`, "--measure-scan-to": `${list.offsetTop + list.offsetHeight}px` }));
  });

  // scene-script:process-week
  motionKit.scene("process-week", () => {
    const list = document.querySelector("#process .process__days"), days = [...list.querySelectorAll(".process__day")];
    const shots = days.map(day => day.querySelector(".process__shot"));
    motionKit.measure(() => {
      motionKit.set(list, { "--process-n": days.length, "--process-reach": `${motionKit.box(days.at(-1)).y - motionKit.box(list).y}px` });
      shots.forEach(shot => motionKit.set(shot, { "--process-x": `${shots[0].offsetLeft - shot.offsetLeft}px`, "--process-y": `${shots[0].offsetTop - shot.offsetTop}px` }));
    });
  });

  // scene-script:reviews-stair
  motionKit.scene("reviews-stair", () => {
    const section = document.getElementById("reviews"), stage = section.querySelector(".reviews__stage"), track = section.querySelector(".reviews__track");
    const cards = [...track.querySelectorAll(".reviews__card")];
    motionKit.measure(() => {
      const distance = Math.max(0, track.scrollWidth - stage.clientWidth);
      motionKit.set(section, { "--reviews-distance": `${distance}px` });
      motionKit.set(track, distance ? { "--reviews-step-on": 1 } : { "--reviews-step": "0px" });
      cards.forEach(card => motionKit.set(card, { "--reviews-reach": distance ? Math.max(0.001, Math.min(card.offsetLeft - cards[0].offsetLeft, distance) / distance) : 1 }));
    });
  });

  // scene-script:footer-mark
  motionKit.scene("footer-mark", () => {
    const width = element => { const range = document.createRange(); range.selectNodeContents(element); return range.getBoundingClientRect().width; };
    const elements = [...document.querySelectorAll("#footer .footer__mark")];
    motionKit.measure(() => elements.forEach(element => {
      const wide = width(element);
      for (const [name, value] of [["narrow", "75%"], ["mid", "100%"]]) {
        element.style.fontStretch = value;
        motionKit.set(element, { [`--footer-${name}`]: wide ? width(element) / wide : 1 });
      }
      element.style.fontStretch = "";
    }));
  });
}
