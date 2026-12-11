// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:app
  motionKit.scene('app', () => {
    const section = document.getElementById('app');
    const stage = section.querySelector('.ap-stage');
    const list = section.querySelector('.ap-notes');
    const notes = section.querySelectorAll('.ap-note');
    const wide = matchMedia('(min-width: 768px)');
    const steps = [];
    section.querySelectorAll('.ap-view').forEach((view, i) => {
      if (!i) return;
      const at = .1 + (i - 1) * .5;
      steps.push([view, at]);
      Array.from(view.children).forEach((child, j) => steps.push([child, at + j * .02]));
    });
    const run = Math.max(1, ...steps.map(([, at]) => at + .2));
    steps.forEach(([node, at]) => motionKit.set(node, { '--app-at': at / run, '--app-for': .2 / run }));
    let first = 0, last = 1;
    motionKit.measure(() => {
      const top = motionKit.box(list).y;
      const centre = note => { const box = motionKit.box(note); return box.y + box.h / 2 - top; };
      const a = centre(notes[0]), z = centre(notes[notes.length - 1]);
      first = a / list.offsetHeight;
      last = z / list.offsetHeight;
      motionKit.set(section, { '--app-first': a + 'px', '--app-last': z + 'px' });
    });
    const mark = progress => {
      const on = Math.min(notes.length - 1, Math.floor(progress * notes.length * .999));
      notes.forEach((note, i) => note.classList.toggle('is-on', i === on));
    };
    motionKit.track(list, 'top 50%', 'bottom 50%', p => { if (wide.matches) mark(last > first ? Math.min(1, Math.max(0, (p - first) / (last - first))) : 0); });
    motionKit.track(stage, 'top 16%', 'bottom 85%', p => { if (!wide.matches) mark(p); });
  });

  // scene-script:challenge
  motionKit.scene('challenge', () => {
    const section = document.getElementById('challenge');
    const map = section.querySelector('.ch-map');
    const dot = section.querySelector('.ch-dot');
    const points = section.querySelectorAll('.ch-points li');
    const wide = matchMedia('(min-width: 768px)');
    const sample = svg => {
      const route = svg.querySelector('.ch-route'), len = route.getTotalLength();
      return { svg, box: svg.viewBox.baseVal, pts: Array.from({ length: 201 }, (_, i) => route.getPointAtLength(len * i / 200)) };
    };
    const desk = sample(section.querySelector('.ch-svg--wide')), phone = sample(section.querySelector('.ch-svg--tall'));
    const at = Array.from(points, li => {
      const x = parseFloat(li.style.getPropertyValue('--ch-x')) / 100 * desk.box.width, y = parseFloat(li.style.getPropertyValue('--ch-y')) / 100 * desk.box.height;
      let best = 0, bd = Infinity;
      desk.pts.forEach((p, i) => { const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = i; } });
      return best / 200;
    });
    let scaleX = 1, scaleY = 1;
    motionKit.measure(() => {
      const { svg, box } = wide.matches ? desk : phone;
      scaleX = svg.clientWidth / box.width;
      scaleY = svg.clientHeight / box.height;
    });
    const place = t => {
      const { pts } = wide.matches ? desk : phone, p = pts[Math.round(t * 200)], end = pts[200];
      motionKit.set(dot, { translate: (p.x - end.x) * scaleX + 'px ' + (p.y - end.y) * scaleY + 'px' });
      points.forEach((li, i) => li.classList.toggle('is-dim', t < (wide.matches ? at[i] : (i + 1) / points.length) - .004));
    };
    motionKit.track(map, 'top 78%', 'bottom 48%', p => { if (wide.matches) place(p); });
    motionKit.track(map, 'top 78%', 'bottom 58%', p => { if (!wide.matches) place(p); });
  });
}
