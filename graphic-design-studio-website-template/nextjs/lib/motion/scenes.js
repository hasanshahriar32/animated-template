// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const section = document.getElementById('opening');
    const stage = section.querySelector('.opening__stage');
    const face = section.querySelector('.opening__face');
    const word = face.querySelector('text[data-focus]');
    const COUNTER = { x: .2975, y: .265, rx: .17, ry: .205, holeX: .082, holeY: .135 };
    motionKit.measure(() => {
      const viewBox = word.ownerSVGElement.viewBox.baseVal;
      const k = face.offsetWidth / viewBox.width;
      const size = parseFloat(getComputedStyle(word).fontSize);
      const box = word.getExtentOfChar(Number(word.dataset.focus) || 0);
      const baseline = word.y.baseVal[0].value;
      const cx = (box.x + size * COUNTER.x - viewBox.x) * k, cy = (baseline - size * COUNTER.y - viewBox.y) * k;
      const w = stage.clientWidth, h = stage.clientHeight, left = face.offsetLeft, top = face.offsetTop;
      motionKit.set(section, {
        '--opening-cx': cx + 'px', '--opening-cy': cy + 'px',
        '--opening-rx': size * COUNTER.rx * k + 'px', '--opening-ry': size * COUNTER.ry * k + 'px',
        '--opening-left': left + 'px', '--opening-top': top + 'px',
        '--opening-tx': w / 2 - left - cx + 'px', '--opening-ty': h / 2 - top - cy + 'px',
        '--opening-scale': Math.hypot(w / 2 / (size * COUNTER.holeX * k), h / 2 / (size * COUNTER.holeY * k)) * 1.06
      });
    });
  });

  // scene-script:work
  motionKit.scene("work", () => {
    const section = document.getElementById('work'), track = section.querySelector('.work__track');
    { const stage = document.querySelector("#work .work__pin"), room = document.createElement('div'), space = document.createElement('div'); room.className = "work-pin-room"; space.className = "work-pin-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space); }
    motionKit.measure(() => {
      const width = document.documentElement.clientWidth;
      motionKit.set(section, { '--work-run': Math.max(0, track.scrollWidth - width), '--work-w': width });
      track.querySelectorAll('.work__item').forEach(item => motionKit.set(item, { '--work-c': item.offsetLeft + item.offsetWidth / 2 }));
    });
  });

  // scene-script:process
  motionKit.scene("process", () => {
    const list = document.querySelector("#process .process__list"), steps = [...list.querySelectorAll('.process__step')];
    motionKit.track(list, "0% 60%", "100% 75%", p => { if (p > 0) { const active = Math.min(steps.length - 1, Math.floor(p * steps.length)); steps.forEach((step, index) => step.classList.toggle('is-active', index === active)); } });
  });

  // scene-script:studio
  motionKit.scene("studio", () => {
    const table = document.querySelector('#studio .studio__table');
    motionKit.measure(() => table.querySelectorAll('.studio__proof').forEach(proof => motionKit.set(proof, {
      '--studio-x': table.offsetWidth / 2 - (proof.offsetLeft + proof.offsetWidth / 2) + 'px',
      '--studio-y': table.offsetHeight * .42 - (proof.offsetTop + proof.offsetHeight / 2) + 'px'
    })));
  });
}
