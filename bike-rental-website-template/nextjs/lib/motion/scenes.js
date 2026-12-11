// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:fleet
  motionKit.scene("fleet", () => {
    const list = document.querySelector("#fleet .fleet__list");
    const tabs = document.createElement("div");
    tabs.className = "fleet__tabs";
    tabs.setAttribute("aria-hidden", "true");
    const tabEls = [...list.querySelectorAll(".fleet__bike")].map(bike => {
      const tab = document.createElement("span");
      tab.className = "m-text-4 fleet__tab";
      tab.textContent = bike.querySelector("h3").textContent;
      return tabs.appendChild(tab);
    });
    const marker = document.createElement("span");
    marker.className = "fleet__marker";
    tabs.append(marker);
    list.before(tabs);
    motionKit.measure(() => tabEls.forEach((tab, index) => motionKit.set(marker, { [`--fleet-x${index}`]: tab.offsetLeft + "px" })));
  });

  // scene-script:routes
  motionKit.scene("routes", () => {
    const section = document.getElementById("routes");
    const stage = section.querySelector(".routes__stage");
    const row = section.querySelector(".routes__row");
    const rail = section.querySelector(".routes__rail");
    const wheel = section.querySelector(".routes__wheel");
    motionKit.measure(() => {
      const roll = Math.max(0, rail.clientWidth - wheel.offsetWidth - wheel.offsetLeft * 2);
      motionKit.set(section, {
        "--routes-run": Math.max(0, row.scrollWidth - stage.clientWidth) + "px",
        "--routes-roll": roll + "px",
        "--routes-turn": roll / (wheel.offsetWidth / 2) * 57.2958 + "deg"
      });
    });
  });

  // scene-script:rides
  motionKit.scene("rides", () => {
    const stage = document.querySelector("#rides .rides__stage");
    const halves = [...stage.querySelectorAll(".rides__half")];
    motionKit.measure(() => {
      const width = stage.clientWidth, middle = width / 2, gap = width * .05;
      const narrow = matchMedia("(max-width: 760px)").matches;
      const [first, last] = halves;
      motionKit.set(first, { "--rides-from": (narrow ? width * .18 : Math.max(0, middle - gap - first.offsetLeft - first.offsetWidth)) + "px" });
      motionKit.set(last, { "--rides-from": (narrow ? -width * .18 : Math.min(0, middle + gap - last.offsetLeft)) + "px" });
    });
  });
}
