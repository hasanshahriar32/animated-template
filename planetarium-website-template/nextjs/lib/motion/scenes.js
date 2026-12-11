// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:journey
  motionKit.scene("journey", () => {
    { const stage = document.querySelector("#journey .jr__pin"), room = document.createElement('div'), space = document.createElement('div'); room.className = "jr-pin-room"; space.className = "jr-pin-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
    const section = document.getElementById("journey"), pin = section.querySelector(".jr__pin"), track = section.querySelector(".jr__track"), line = section.querySelector(".jr__line"), stops = [...section.querySelectorAll(".jr__stop")];
    motionKit.measure(() => {
      const distance = Math.max(0, track.scrollWidth - pin.clientWidth), view = pin.clientWidth, origin = track.getBoundingClientRect().left;
      motionKit.set(section, { "--journey-distance": `${distance}px`, "--journey-run": `${line.offsetWidth}px` });
      stops.forEach(stop => {
        const box = stop.getBoundingClientRect(), from = box.left - origin - view, to = from + view / 2 + box.width / 2;
        const drift = travel => `${9 * Math.min(1, Math.max(0, (to - travel) / (to - from)))}%`;
        const start = Math.min(distance, Math.max(0, from)), end = Math.max(start + 1, Math.min(distance, to));
        motionKit.set(stop, { "--journey-drift-start": `${start}px`, "--journey-drift-end": `${end}px`, "--journey-drift-from": drift(start), "--journey-drift-to": drift(end) });
      });
    });
  });
}
