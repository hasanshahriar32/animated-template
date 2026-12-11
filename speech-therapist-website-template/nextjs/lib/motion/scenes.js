// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:visit
  motionKit.scene("visit", () => {
    const list = document.querySelector("#visit .visit__cards");
    motionKit.measure(() => motionKit.set(list, { "--visit-from": (innerHeight - list.offsetTop + 40) + "px" }));
    { const items = [["#visit .visit__title > span:nth-of-type(1)", "is-on", true, [0.13846]], ["#visit .visit__title > span:nth-of-type(4)", "is-on", false, [0.75385]], ["#visit .visit__title > span:nth-of-type(2)", "is-on", false, [0.13846,0.44615]], ["#visit .visit__title > span:nth-of-type(3)", "is-on", false, [0.44615,0.75385]]].map(([s, c, initial, at]) => [document.querySelector(s), c, initial, at]); motionKit.track(document.querySelector("#visit .visit__track"), "0% 0%", "100% 100%", p => items.forEach(([el, c, initial, at]) => el.classList.toggle(c, at.reduce((on, x) => p >= x ? !on : on, initial)))); }
  });

  // scene-script:home
  motionKit.scene("home", () => {
    const section = document.getElementById("home");
    const track = section.querySelector(".home__track"), list = section.querySelector(".home__list");
    const msgs = [...list.children], lifts = [];
    const eased = t => t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
    motionKit.measure(() => {
      lifts.length = 0;
      msgs.forEach(msg => lifts.push(Math.max(0, list.offsetHeight - (msg.offsetTop - (msg.offsetParent === list ? 0 : list.offsetTop) + msg.offsetHeight))));
    });
    motionKit.track(track, "top top", "bottom bottom", p => {
      const t = p * (msgs.length - 1.05) - 0.2, k = Math.max(0, Math.min(msgs.length - 2, Math.floor(t)));
      const f = eased(Math.min(1, Math.max(0, (t - k) / 0.45)));
      const y = lifts[k] + ((lifts[k + 1] ?? lifts[k]) - lifts[k]) * f;
      motionKit.set(list, { "--home-lift": (y > 0.5 ? y : 0) + "px" });
    });
  });

  // scene-script:places
  motionKit.scene("places", () => {
    const section = document.getElementById("places");
    const items = [...section.querySelectorAll(".places__item")];
    const index = document.createElement("ol");
    index.className = "places__index";
    index.setAttribute("aria-hidden", "true");
    items.forEach(item => {
      const mark = document.createElement("li");
      mark.textContent = item.querySelector(".places__name")?.textContent || "";
      index.append(mark);
    });
    section.querySelector(".places__head").after(index);
    const marks = [...index.children], pics = items.map(item => item.querySelector(".places__pic"));
    motionKit.measure(() => pics.forEach(pic => motionKit.set(pic, { "--places-r": 0.5 * Math.min(pic.offsetWidth, pic.offsetHeight) + "px" })));
    motionKit.track(section.querySelector(".places__track"), "top top", "bottom bottom", p => {
      const current = Math.max(0, Math.min(items.length - 1, Math.floor(p * (items.length - 0.75) + 0.55)));
      marks.forEach((mark, k) => mark.classList.toggle("is-on", k === current));
    });
  });

  // scene-script:contact
  motionKit.scene("contact", () => {
    const sky = document.querySelector("#contact .contact__sky");
    motionKit.measure(() => {
      const w = sky.offsetWidth, h = sky.offsetHeight, fw = Math.min(w * 0.5, 600), fh = fw / 1.68;
      motionKit.set(sky, {
        "--contact-x": (w - fw) / 2 + "px", "--contact-y": (h - fh) / 2 + "px",
        "--contact-rx": fw * 0.4 + "px", "--contact-ry": fh * 0.5 + "px",
        "--contact-r": (parseFloat(getComputedStyle(sky).borderTopLeftRadius) || 0) + "px"
      });
    });
  });
}
