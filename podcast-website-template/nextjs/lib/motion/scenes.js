// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
  const opening = document.getElementById('opening');
    const nav = document.getElementById('nav');
    if (nav) motionKit.measure(() => motionKit.set(opening, { '--op-nav': nav.offsetHeight + 'px' }));
  });

  // scene-script:episode
  motionKit.scene('episode', () => {
  const list = document.querySelector('#episode .ep-script');
    const paragraphs = [...list.querySelectorAll('blockquote p')];
    let words = 0;
    paragraphs.forEach(paragraph => {
      motionKit.set(paragraph, { '--episode-w0': words });
      words += paragraph.textContent.trim().split(/\s+/).length;
    });
    const total = .25 + .08 * (words - 1);
    motionKit.set(list, { '--episode-step': .08 / total, '--episode-len': .25 / total });
  });

  // scene-script:shows
  motionKit.scene('shows', () => {
  const section = document.getElementById('shows');
    const stage = section.querySelector('.sh-stage');
    const track = section.querySelector('.sh-track');
    section.querySelectorAll('.sh-cell').forEach(cell => {
      const tile = cell.querySelector('.sh-tile');
      const colour = getComputedStyle(tile).backgroundColor;
      [3, 2, 1].forEach(step => {
        const ghost = document.createElement('span');
        ghost.className = 'sh-ghost';
        ghost.setAttribute('aria-hidden', 'true');
        motionKit.set(ghost, { '--sh-g': step, background: colour });
        cell.insertBefore(ghost, tile);
      });
    });
    motionKit.measure(() => {
      const style = getComputedStyle(stage);
      const inner = stage.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      motionKit.set(section, { '--shows-distance': Math.max(0, track.scrollWidth - inner) + 'px' });
    });
    let lastY = scrollY, lastTime = performance.now(), settle = 0;
    motionKit.track(section, 'top 0%', 'bottom 100%', progress => {
      const now = performance.now(), moved = scrollY - lastY, time = now - lastTime;
      lastY = scrollY;
      lastTime = now;
      if (!moved || !time || progress <= 0 || progress >= 1) return;
      motionKit.set(track, { '--shows-spread': Math.max(-30, Math.min(30, moved / time * 1000 / 30)) });
      clearTimeout(settle);
      settle = setTimeout(() => motionKit.set(track, { '--shows-spread': 0 }), 140);
    });
  });

  // scene-script:authors
  motionKit.scene('authors', () => {
  const grid = document.querySelector('#authors .au-grid');
    const faces = [...grid.querySelectorAll('.au-face')];
    const centre = element => {
      let x = element.offsetWidth / 2, y = element.offsetHeight / 2;
      for (let node = element; node && node !== grid; node = node.offsetParent) { x += node.offsetLeft; y += node.offsetTop; }
      return { x, y };
    };
    motionKit.measure(() => {
      const first = centre(faces[0]);
      faces.forEach((face, index) => {
        const own = centre(face), x = grid.offsetWidth / 2 + (index - (faces.length - 1) / 2) * faces[0].offsetWidth * .36;
        motionKit.set(face, { '--authors-x': x - own.x + 'px', '--authors-y': first.y - own.y + 'px' });
      });
    });
  });

  // scene-script:submit
  motionKit.scene('submit', () => {
  const section = document.getElementById('submit');
    const area = section.querySelector('.sb-path');
    const svg = section.querySelector('.sb-line');
    const path = svg.querySelector('path');
    const rail = section.querySelector('.sb-rail');
    const marker = section.querySelector('.sb-marker');
    const steps = [...section.querySelectorAll('.sb-step')];
    const fills = steps.map(step => step.querySelector('.sb-fill'));
    const texts = steps.map(step => step.querySelector('.sb-text'));
    const wide = matchMedia('(min-width: 900px)');
    const total = path.getTotalLength();
    const samples = Array.from({ length: 241 }, (_, i) => path.getPointAtLength(total * i / 240));
    const anchors = [200, 600, 1000].map(x => {
      let best = 0;
      samples.forEach((point, i) => { if (Math.hypot(point.x - x, point.y - 80) < Math.hypot(samples[best].x - x, samples[best].y - 80)) best = i; });
      return best / 240;
    });
    let marks = anchors, scale = 1, top = 0, railX = 0, railY = 0, railH = 1;
    motionKit.measure(() => {
      if (wide.matches) {
        const outer = area.getBoundingClientRect(), box = svg.getBoundingClientRect();
        scale = box.width / 1200; top = box.top - outer.top; marks = anchors;
        return;
      }
      railX = rail.offsetLeft + 2; railY = rail.offsetTop; railH = rail.offsetHeight || 1;
      marks = steps.map(step => (step.offsetTop + 36 - railY) / railH);
    });
    motionKit.track(area, 'top 74%', 'bottom 58%', progress => {
      if (wide.matches) {
        const point = path.getPointAtLength(progress * total);
        const ahead = path.getPointAtLength(Math.min(total, progress * total + 3));
        const angle = Math.atan2(ahead.y - point.y, ahead.x - point.x) * 180 / Math.PI;
        motionKit.set(marker, { transform: 'translate(' + point.x * scale + 'px, ' + (top + point.y * scale) + 'px) rotate(' + angle + 'deg)' });
        motionKit.set(path, { 'stroke-dashoffset': 1 - progress });
      } else {
        motionKit.set(marker, { transform: 'translate(' + railX + 'px, ' + (railY + progress * railH) + 'px) rotate(90deg)' });
        motionKit.set(rail, { scale: '1 ' + progress });
      }
      steps.forEach((step, i) => {
        const reached = Math.max(0, Math.min(1, (progress - marks[i] + .03) / .06));
        motionKit.set(fills[i], { scale: reached });
        motionKit.set(texts[i], { opacity: .3 + .7 * reached });
      });
    });
  });

  // scene-script:letters
  motionKit.scene('letters', () => {
  const section = document.getElementById('letters');
    const grid = section.querySelector('.lt-grid');
    const view = section.querySelector('.lt-window');
    const thread = section.querySelector('.lt-thread');
    const messages = [...thread.children];
    const inOut = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(2 - 2 * t, 3) / 2;
    let stops = [], at = 0;
    motionKit.measure(() => {
      const height = grid.offsetHeight;
      at = parseFloat(getComputedStyle(section).paddingTop) + height / 2;
      stops = messages.map(message => Math.min(0, view.clientHeight - (message.offsetTop + message.offsetHeight) - 12));
      stops[0] = 0;
      motionKit.set(section, { '--letters-h': height + 'px', '--letters-at': at + 'px' });
    });
    motionKit.track(section, 'top 100%', 'bottom 0%', progress => {
      const screen = innerHeight;
      const time = (progress * (section.offsetHeight + screen) - screen / 2 - at) / (screen * 1.3) * (messages.length - 1.3);
      let y = 0;
      for (let i = 1; i < messages.length; i++) {
        const step = Math.min(1, (time - i + 1) / .5);
        if (step > 0) y = stops[i - 1] + (stops[i] - stops[i - 1]) * inOut(step);
      }
      motionKit.set(thread, { translate: '0px ' + y + 'px' });
    });
  });
}
