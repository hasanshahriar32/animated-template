// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:fittings-track
  motionKit.scene("fittings-track", () => {
    const section = document.getElementById('fittings');
    const stage = section.querySelector('.ft-stage');
    const view = section.querySelector('.ft-view');
    const track = section.querySelector('.ft-track');
    const progress = section.querySelector('.ft-progress');
    const steps = [...section.querySelectorAll('.ft-step')];
    const marks = steps.map((step, index) => {
      const mark = document.createElement('span');
      mark.className = 'm-spark';
      mark.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 0C12.7 7.3 16.7 11.3 24 12 16.7 12.7 12.7 16.7 12 24 11.3 16.7 7.3 12.7 0 12 7.3 11.3 11.3 7.3 12 0Z"/></svg>';
      mark.style.left = `${steps.length > 1 ? (index / (steps.length - 1)) * 100 : 0}%`;
      progress.append(mark);
      return mark;
    });
    motionKit.measure(() => {
      const width = view.clientWidth, left = motionKit.box(view).x;
      const distance = Math.max(1, track.scrollWidth - width);
      motionKit.set(section, { '--fittings-travel': `${distance}px` });
      const shares = (element, from, to) => motionKit.set(element, { '--fittings-from': from / distance, '--fittings-to': to / distance });
      section.querySelectorAll('.ft-photo').forEach(photo => {
        const box = motionKit.box(photo), x = box.x - left;
        shares(photo, x - width, x + box.w - width * 0.96);
      });
      section.querySelectorAll('.ft-dash').forEach(dash => {
        const box = motionKit.box(dash), x = box.x - left, centre = x + box.w / 2;
        if (centre >= width) return shares(dash, centre - width, centre - width * 0.75);
        const quarter = width / 4, drawn = Math.min(1, (Math.sqrt(quarter * quarter + 4 * box.w * (width - x)) - quarter) / (2 * box.w));
        shares(dash, x - width, x + box.w * drawn - width * 0.75);
      });
    });
    let moved = false;
    motionKit.track(stage, 'top top', 'bottom bottom', value => {
      moved ||= value > 0;
      if (moved) marks.forEach((mark, index) => mark.classList.toggle('is-lit', value >= index / Math.max(1, marks.length - 1) - 0.002));
    });
  });

  // scene-script:cut-ease
  motionKit.scene("cut-ease", () => {
    const words = [...document.querySelectorAll('#cut .ct-word')];
    const width = word => { const range = document.createRange(); range.selectNodeContents(word); return range.getBoundingClientRect().width; };
    motionKit.measure(() => words.forEach(word => {
      word.style.animation = 'none';
      const full = width(word);
      const at = face => { word.style.fontStretch = face; return (width(word) / full).toFixed(4); };
      if (full) motionKit.set(word, { '--cut-tight': at('75%'), '--cut-mid': at('112.5%') });
      word.style.fontStretch = word.style.animation = '';
    }));
  });

  // scene-script:visits-stamp
  motionKit.scene("visits-stamp", () => {
    const section = document.getElementById('visits');
    const list = section.querySelector('.vs-list');
    const roller = section.querySelector('.vs-roller');
    const items = [...section.querySelectorAll('.vs-item')];
    if (items.length < 2 || !roller) return;
    let centres = [], at = 0;
    const mark = () => {
      const reached = centres[0] + at * (centres[centres.length - 1] - centres[0]) + 2;
      items.forEach((item, index) => item.classList.toggle('is-pending', centres[index] > reached));
    };
    motionKit.measure(() => {
      centres = items.map(item => item.offsetTop + item.offsetHeight / 2);
      const span = centres[centres.length - 1] - centres[0];
      motionKit.set(roller, { '--visits-span': `${span}px`, '--visits-turn': `${-(span / (roller.offsetWidth / 2)) * (180 / Math.PI)}deg` });
      mark();
    });
    motionKit.track(list, 'top 62%', 'bottom 62%', value => { at = value; mark(); });
  });

  // scene-script:archive-bands
  motionKit.scene("archive-bands", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    const copy = (element, deep, attrs = {}) => { const el = element.cloneNode(deep); for (const [k, v] of Object.entries(attrs)) v == null ? el.removeAttribute(k) : el.setAttribute(k, v); return el; };
    { const parent = document.querySelector("#archive .m-pill"); parent.append(...Array.from({ length: 5 }, (_, i) => make("span", { class: "ar-band", "aria-hidden": "true", style: `clip-path: inset(${["0% 0% 8","20% 0% 6","40% ","60% 0% 2","80% 0% "][i]}0%)` }, copy(parent.querySelector(":scope > img:nth-of-type(1)"), false, { "alt": "" })))); }
  });
}
