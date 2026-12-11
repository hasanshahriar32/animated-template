// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:banker
  motionKit.scene("banker", () => {
    document.querySelectorAll('#banker .bk-step').forEach(step => {
      const end = step.matches(':last-child') ? 'bottom 0%' : 'bottom 62%';
      motionKit.track(step, 'top 62%', end, progress => step.toggleAttribute('data-active', progress > 0 && progress < 1));
    });
  });

  // scene-script:work
  motionKit.scene("work", () => {
    const section = document.getElementById('work');
    const runway = section.querySelector('.wk-runway');
    const viewport = section.querySelector('.wk-viewport');
    const track = section.querySelector('.wk-track');
    const items = [...track.querySelectorAll('.wk-card')].map(card => ({ card, photo: card.querySelector('.wk-photo'), start: 0, span: 1, clip: '' }));
    let distance = 0;
    motionKit.measure(() => {
      distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
      motionKit.set(section, { '--wk-dist': `${distance}px` });
      const viewLeft = viewport.getBoundingClientRect().left, trackLeft = track.getBoundingClientRect().left;
      items.forEach(item => {
        const left = viewLeft + item.card.getBoundingClientRect().left - trackLeft;
        const finalLeft = viewLeft + item.card.offsetLeft - distance;
        const end = Math.max(.5, finalLeft / innerWidth + .005) * innerWidth;
        item.start = left - innerWidth;
        item.span = Math.max(1, innerWidth - end);
      });
    });
    motionKit.track(runway, 'top 0%', 'bottom 100%', progress => {
      const moved = progress * distance;
      items.forEach(item => {
        const open = Math.min(1, Math.max(0, (moved - item.start) / item.span));
        const left = (1 - open) ** 3;
        const clip = open === 1 ? 'none' : `inset(${7 * left}% 0% ${7 * left}% ${42 * left}% round 18px)`;
        if (clip !== item.clip) motionKit.set(item.photo, { 'clip-path': item.clip = clip });
      });
    });
  });

  // scene-script:lettering
  motionKit.scene("lettering", () => {
    const make = (tag, attrs, ...children) => { const el = tag.startsWith('svg:') ? document.createElementNS('http://www.w3.org/2000/svg', tag.slice(4)) : document.createElement(tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); el.append(...children); return el; };
    document.querySelector("#lettering .lt-inscription > span:nth-of-type(1)").append(...Array.from({ length: 2 }, (_, i) => make("span", { class: "lt-guide", "aria-hidden": "true", style: `top: ${20 + 66 * i}%` })));
    document.querySelector("#lettering .lt-inscription > span:nth-of-type(2)").append(...Array.from({ length: 2 }, (_, i) => make("span", { class: "lt-guide", "aria-hidden": "true", style: `top: ${20 + 66 * i}%` })));
    document.querySelector("#lettering .lt-inscription > span:nth-of-type(3)").append(...Array.from({ length: 2 }, (_, i) => make("span", { class: "lt-guide", "aria-hidden": "true", style: `top: ${20 + 66 * i}%` })));
  });
}
