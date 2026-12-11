// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:seasons
  motionKit.scene("seasons", () => {
    { const stage = document.querySelector("#seasons .seasons__viewport"), room = document.createElement('div'), space = document.createElement('div'); room.className = "seasons-viewport-room"; space.className = "seasons-viewport-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
  });

  // scene-script:handover
  motionKit.scene("handover", () => {
    { const stage = document.querySelector("#handover .handover__stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "handover-stage-room"; space.className = "handover-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
    const stage = document.querySelector("#handover .handover__stage"), items = [...stage.querySelectorAll(".handover__item")];
    const wide = matchMedia('(min-width: 761px)');
    const seeded = (index, salt) => { const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453; return x - Math.floor(x); };
    const offsetIn = element => { let x = 0, y = 0, node = element; while (node && node !== stage) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; } return { x, y }; };
    motionKit.measure(() => items.forEach((item, index) => {
      if (wide.matches) {
        const at = offsetIn(item);
        motionKit.set(item, { '--handover-x': `${stage.offsetWidth * (0.05 + seeded(index, 1) * 0.3) - at.x}px`, '--handover-y': `${stage.offsetHeight * (0.32 + seeded(index, 2) * 0.3) - at.y}px`, '--handover-r': `${(seeded(index, 3) - 0.5) * 34}deg` });
      } else {
        const side = index % 2 ? 1 : -1;
        motionKit.set(item, { '--handover-x': `${side * (35 + seeded(index, 1) * 25)}vw`, '--handover-y': '0px', '--handover-r': `${side * (8 + seeded(index, 3) * 14)}deg` });
      }
    }));
  });
}
