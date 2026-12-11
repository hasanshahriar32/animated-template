// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:finishes
  motionKit.scene("finishes", () => {
    { const stage = document.querySelector("#finishes .finishes__stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "finishes-stage-room"; space.className = "finishes-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
    const section = document.getElementById("finishes"), stage = section.querySelector(".finishes__stage"), head = section.querySelector(".finishes__head"), track = section.querySelector(".finishes__track"), photo = section.querySelector(".finish__photo");
    motionKit.measure(() => {
      const narrow = matchMedia("(max-width: 860px)").matches;
      const space = innerHeight - head.getBoundingClientRect().bottom + stage.getBoundingClientRect().top - (narrow ? 200 : 210);
      const card = Math.max(180, Math.min(narrow ? innerWidth * .64 : Math.max(innerWidth * .25, 280), narrow ? 300 : 360, space / 1.25));
      motionKit.set(section, { "--finishes-card": card + "px", "--finishes-gap": card * (narrow ? .26 : .42) + "px", "--finishes-window": card + (narrow ? 14 : 64) * 2 + "px" });
      const distance = track.scrollWidth - innerWidth;
      motionKit.set(section, { "--finishes-band-top": photo.getBoundingClientRect().top - stage.getBoundingClientRect().top - 16 + "px", "--finishes-band-h": photo.offsetHeight + 32 + "px", "--finishes-distance": distance + "px", "--finishes-pin": distance * (narrow ? 1.7 : 1.5) + "px" });
    });
  });

  // scene-script:layers
  motionKit.scene("layers", () => {
    { const stage = document.querySelector("#layers .layers__stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "layers-stage-room"; space.className = "layers-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
  });

  // scene-script:club
  motionKit.scene("club", () => {
    { const stage = document.querySelector("#club .club__stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "club-stage-room"; space.className = "club-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
  });

  // scene-script:visit
  motionKit.scene("visit", () => {
    const section = document.getElementById("visit");
    motionKit.measure(() => motionKit.set(section, { "--visit-height": section.offsetHeight + "px" }));
  });
}
