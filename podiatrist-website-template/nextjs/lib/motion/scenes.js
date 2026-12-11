// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:visit
  motionKit.scene("visit", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    document.querySelector("#visit .vi-step--1 > .m-text-6").before(make("span", { class: "vi-fill", "aria-hidden": "true" }));
    document.querySelector("#visit .vi-step--2 > .vi-circle").before(make("span", { class: "vi-fill", "aria-hidden": "true" }));
    document.querySelector("#visit .vi-step--3 > .vi-circle").before(make("span", { class: "vi-fill", "aria-hidden": "true" }));
    document.querySelector("#visit .vi-step--4 > .m-text-6").before(make("span", { class: "vi-fill", "aria-hidden": "true" }));
  });

  // scene-script:gait
  motionKit.scene("gait", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    if (matchMedia("(min-width: 700px)").matches) {
      document.querySelector("#gait .ga-stage").append(make("div", { class: "ga-strips", "aria-hidden": "true" }, ...Array.from({ length: 9 }, (_, j) => make("div", { class: "ga-strip", style: `top: ${11.1111 * j}%; height: calc(11.1111% + 1px)` }, make("img", { src: "https://images.unsplash.com/photo-1695918425801-41dd27ed8277?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dHJlYWRtaWxsJTIwcnVubmluZyUyMGxlZ3N8ZW58MXwwfHx8MTc5MTU3MDMwNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80", alt: "", style: `top: calc(${-100 * j}% + ${j}px); height: calc(900% - 9px)` })))));
    } else {
      document.querySelector("#gait .ga-stage").append(make("div", { class: "ga-strips", "aria-hidden": "true" }, ...Array.from({ length: 7 }, (_, j) => make("div", { class: "ga-strip", style: `top: ${14.2857 * j}%; height: calc(14.2857% + 1px)` }, make("img", { src: "https://images.unsplash.com/photo-1695918425801-41dd27ed8277?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dHJlYWRtaWxsJTIwcnVubmluZyUyMGxlZ3N8ZW58MXwwfHx8MTc5MTU3MDMwNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80", alt: "", style: `top: calc(${-100 * j}% + ${j}px); height: calc(700% - 7px)` })))));
    }
  });

  // scene-script:stories
  motionKit.scene("stories", () => {
    document.querySelectorAll("#stories .st-quote p").forEach(quote => {
      const words = quote.textContent.trim().split(/\s+/);
      quote.textContent = "";
      words.forEach((word, position) => {
        const span = document.createElement("span");
        span.className = "st-word";
        span.textContent = word;
        motionKit.set(span, { "--i": position, "--n": words.length });
        quote.append(span);
        if (position < words.length - 1) quote.append(" ");
      });
    });
  });

  // scene-script:faq
  motionKit.scene("faq", () => {
    const items = [...document.querySelectorAll("#faq .fq-item")];
    motionKit.measure(() => items.forEach((item, index) => motionKit.set(item, { "--faq-fold": `${-(item.offsetTop - items[0].offsetTop) * .86}px`, "--faq-tilt": index % 2 ? "1.4deg" : "-1.4deg" })));
  });
}
