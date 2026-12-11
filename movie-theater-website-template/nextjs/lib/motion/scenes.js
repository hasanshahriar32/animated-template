// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:programme
  motionKit.scene('programme', () => {
    const section = document.getElementById('programme');
    const list = section.querySelector('.programme__days');
    const days = [...list.querySelectorAll(':scope > .programme__day')];
    const stills = [...section.querySelectorAll('.programme__still')];
    const pane = section.querySelector('.programme__pane');
    const count = Math.min(days.length, stills.length);
    const ease = t => t < .5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2;
    let bounds = [], width = .06;
    motionKit.measure(() => {
      const height = list.offsetHeight || 1;
      bounds = days.slice(0, count).map(day => day.offsetTop / height);
      width = Math.min(.1, 120 / height);
    });
    motionKit.track(list, 'top 62%', 'bottom 62%', progress => {
      let lit = progress > 0 ? 0 : -1, swing = 0;
      for (let i = 1; i < count; i++) {
        const local = Math.min(1, Math.max(0, (progress - (bounds[i] - width / 2)) / width));
        stills[i].style.clipPath = `inset(0% 0% 0% ${((1 - ease(local)) * 100).toFixed(2)}%)`;
        swing = Math.max(swing, Math.sin(Math.PI * local));
        if (progress >= bounds[i]) lit = i;
      }
      motionKit.set(pane, { '--programme-swing': swing.toFixed(4) });
      days.forEach((day, i) => day.classList.toggle('is-lit', i === lit));
    });
  });

  // scene-script:picks
  motionKit.scene('picks', () => {
    const grid = document.querySelector('#picks .picks__notes');
    const notes = [...grid.querySelectorAll(':scope > .picks__note')];
    const phone = matchMedia('(max-width: 760px)');
    const centre = node => ({ x: node.offsetLeft + node.offsetWidth / 2, y: node.offsetTop + node.offsetHeight / 2 });
    motionKit.measure(() => {
      const pile = phone.matches ? centre(notes[0]) : { x: grid.clientWidth / 2, y: grid.clientHeight / 2 };
      notes.forEach(note => {
        const own = centre(note);
        motionKit.set(note, { '--picks-x': `${pile.x - own.x}px`, '--picks-y': `${pile.y - own.y}px` });
      });
    });
  });

  // scene-script:seasons
  motionKit.scene('seasons', () => {
    const section = document.getElementById('seasons');
    const pin = section.querySelector('.seasons__pin');
    const track = section.querySelector('.seasons__track');
    const panels = [...track.children].map(panel => ({ panel, pane: panel.querySelector('.m-window__pane'), start: 0, end: 1 }));
    let distance = 0;
    motionKit.measure(() => {
      const padding = parseFloat(getComputedStyle(pin).paddingLeft), view = pin.clientWidth;
      const base = track.getBoundingClientRect().left;
      distance = Math.max(0, track.scrollWidth - view + padding * 2);
      motionKit.set(section, { '--seasons-distance': `${distance}px` });
      panels.forEach(entry => {
        const box = entry.panel.getBoundingClientRect(), left = box.left - base + padding;
        entry.start = left - view;
        entry.end = left + box.width;
      });
    });
    motionKit.track(section, 'top top', 'bottom bottom', progress => {
      const run = progress * distance;
      panels.forEach(({ pane, start, end }) => {
        const local = Math.min(1, Math.max(0, (run - start) / (end - start)));
        const turn = local < .42 ? -36 * (1 - local / .42) ** 3 : local < .62 ? 0 : 18 * ((local - .62) / .38) ** 2;
        motionKit.set(pane, { '--seasons-turn': `${turn.toFixed(3)}deg` });
      });
    });
  });
}
