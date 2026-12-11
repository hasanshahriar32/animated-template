// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:languages-track
  motionKit.scene("languages-track", () => {
    const section = document.getElementById("languages");
    const viewport = section.querySelector(".lg-viewport"), track = section.querySelector(".lg-track");
    motionKit.measure(() => {
      const travel = Math.max(0, track.scrollWidth - viewport.clientWidth + parseFloat(getComputedStyle(viewport).paddingLeft) * 2);
      motionKit.set(section, { "--languages-travel": travel + "px" });
      track.querySelectorAll(":scope > .lg-panel").forEach(panel => {
        const left = motionKit.box(panel).x;
        panel.toggleAttribute("data-languages-late", left >= innerWidth * 0.98);
        motionKit.set(panel, { "--languages-left": left + "px" });
      });
    });
  });

  // scene-script:trial-pile
  motionKit.scene("trial-pile", () => {
    const pile = document.querySelector("#trial .tr-pile");
    const drops = [...pile.querySelectorAll(":scope > .tr-piece")].slice(1);
    motionKit.measure(() => drops.forEach(piece => motionKit.set(piece, { "--trial-lift": -(piece.offsetTop + piece.offsetHeight + pile.offsetTop + 40) + "px" })));
  });

  // scene-script:overheard-thread
  motionKit.scene("overheard-thread", () => {
    { const stage = document.querySelector("#overheard .oh-stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "oh-stage-room"; space.className = "oh-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
    const thread = document.querySelector("#overheard .oh-thread"), win = document.querySelector("#overheard .oh-window");
    motionKit.measure(() => motionKit.set(thread, { "--overheard-climb": -Math.max(0, thread.offsetHeight - win.clientHeight + 24) + "px" }));
  });
}
