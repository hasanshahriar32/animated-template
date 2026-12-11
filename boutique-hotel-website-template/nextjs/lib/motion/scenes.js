// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:rooms
  motionKit.scene("rooms", () => {
    const line = document.querySelector("#rooms .rooms__line"), names = [...line.querySelectorAll(".rooms__name")];
    motionKit.measure(() => names.forEach((name, i) => motionKit.set(line, { [`--rooms-x-${i}`]: `${names[0].offsetLeft - name.offsetLeft}px` })));
    { const items = [["#rooms .m-text-2 > span:nth-of-type(1)", "is-current", true, [0.25]], ["#rooms .m-text-2 > span:nth-of-type(3)", "is-current", false, [0.75]], ["#rooms .m-text-2 > span:nth-of-type(2)", "is-current", false, [0.25,0.75]]].map(([s, c, initial, at]) => [document.querySelector(s), c, initial, at]); motionKit.track(document.querySelector("#rooms .rooms__track"), "0% 0%", "100% 100%", p => items.forEach(([el, c, initial, at]) => el.classList.toggle(c, at.reduce((on, x) => p >= x ? !on : on, initial)))); }
  });

  // scene-script:harbour
  motionKit.scene("harbour", () => {
    const grid = document.querySelector("#harbour .harbour__grid"), tiles = [...grid.querySelectorAll(".harbour__tile")];
    if (!tiles.length) throw new Error("harbour: markup changed");
    motionKit.measure(() => {
      const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length, middle = (columns - 1) / 2;
      tiles.forEach((tile, i) => {
        const side = (i % columns) - middle;
        motionKit.set(tile, { "--harbour-side": Math.sign(side) * Math.min(1, Math.abs(side)), "--harbour-mid": side ? 0 : 1 });
      });
    });
  });

  // scene-script:guestbook
  motionKit.scene("guestbook", () => {
    const lines = [...document.querySelectorAll("#guestbook .guestbook__line")];
    if (!lines.length) throw new Error("guestbook: no lines");
    lines.forEach((line, i) => motionKit.set(line, { "--guestbook-l": i, "--guestbook-ln": lines.length }));
  });
}
