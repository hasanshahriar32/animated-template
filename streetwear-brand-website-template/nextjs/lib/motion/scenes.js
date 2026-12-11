// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:process-track
  motionKit.scene('process-track', () => {
    const section = document.getElementById('process');
    const track = section.querySelector('.pr-track'), steps = [...section.querySelectorAll('.pr-step')];
    motionKit.measure(() => {
      const run = Math.max(1, track.scrollWidth - innerWidth);
      motionKit.set(section, { '--process-run': run + 'px' });
      steps.forEach((step, i) => {
        const start = step.offsetLeft - innerWidth * .96, end = step.offsetLeft + step.offsetWidth / 2 - innerWidth * .52;
        const from = Math.min(run - 1, Math.max(0, start)), to = Math.max(from + 1, Math.min(run, end));
        motionKit.set(step.querySelector('.pr-photo'), {
          '--process-turn': (i % 2 ? 12 : -12) + 'deg',
          '--process-left': (end - from) / (end - start),
          '--process-rest': (end - to) / (end - start),
          '--process-from': from + 'px',
          '--process-to': to + 'px'
        });
      });
    });
  });

  // scene-script:crew-unpack
  motionKit.scene('crew-unpack', () => {
    const wall = document.querySelector('#crew .cw-wall'), items = [...wall.querySelectorAll('.cw-item')];
    motionKit.measure(() => items.forEach(item => motionKit.set(item, {
      '--crew-x': (wall.offsetWidth / 2 - (item.offsetLeft + item.offsetWidth / 2)) * .9 + 'px',
      '--crew-y': (Math.min(wall.offsetHeight, innerHeight) / 2 - (item.offsetTop + item.offsetHeight / 2)) * .9 + 'px'
    })));
  });

  // scene-script:heavy-tour
  motionKit.scene('heavy-tour', () => {
    const section = document.getElementById('heavy');
    const head = section.querySelector('.hv-head'), stage = section.querySelector('.hv-stage'), zoom = section.querySelector('.hv-zoom');
    const items = [...section.querySelectorAll('.hv-item')], rings = [...section.querySelectorAll('.hv-marks ellipse')];
    const S = 2.2, step = 1.6, duration = items.length * step + 1;
    const pan = percent => Math.min(0, Math.max(100 - 100 * S, 100 * (.5 - percent / 100 * S))) + '%';
    items.forEach((item, i) => motionKit.set(zoom, { ['--heavy-x' + i]: pan(+item.dataset.x), ['--heavy-y' + i]: pan(+item.dataset.y) }));
    rings.forEach((ring, i) => motionKit.set(ring, { '--heavy-len': Math.ceil(ring.getTotalLength()) + 2 + 'px', '--heavy-ring': i }));
    let before = 0, active = -1;
    motionKit.measure(() => {
      const place = head.offsetTop + head.offsetHeight + parseFloat(getComputedStyle(head).marginBottom);
      motionKit.set(section, { '--heavy-head': place + 'px', '--heavy-stage': stage.offsetHeight + 'px' });
      before = place - parseFloat(getComputedStyle(stage).top);
    });
    const setActive = index => {
      if (index === active) return;
      items.forEach((item, i) => i === index ? item.setAttribute('data-active', '') : item.removeAttribute('data-active'));
      active = index;
    };
    motionKit.track(section, 'top 0%', 'bottom 100%', progress => {
      const time = (progress * (section.offsetHeight - innerHeight) - before) / (innerHeight * 3) * duration;
      const index = Math.floor((time - .5) / step);
      setActive(time > .5 && index < items.length && (time - .5) % step < step - .2 ? index : -1);
    });
  });

  // scene-script:drops-marker
  motionKit.scene('drops-marker', () => {
    const list = document.querySelector('#drops .ds-list'), mark = document.querySelector('#drops .ds-mark');
    const rows = [...list.querySelectorAll('.ds-row')];
    let current = -1, progress = 0, sweep;
    const indexAt = value => Math.min(rows.length - 1, Math.max(0, Math.floor(value * rows.length)));
    const rest = index => ({ y: rows[index].offsetTop + 'px', height: rows[index].offsetHeight / (mark.offsetHeight || 100) });
    const write = ({ y, height }) => motionKit.set(mark, { translate: '0px ' + y, scale: '1 ' + height });
    motionKit.measure(() => {
      sweep?.cancel();
      current = indexAt(progress);
      write(rest(current));
    });
    motionKit.track(list, 'top 62%', 'bottom 42%', value => {
      progress = value;
      const index = indexAt(value);
      if (index === current) return;
      current = index;
      const style = getComputedStyle(mark), [width, height = width] = style.scale.split(' '), y = style.translate;
      const to = rest(index), next = '0px ' + to.y;
      sweep?.cancel();
      write(to);
      sweep = mark.animate([
        { translate: y, scale: width + ' ' + height, transformOrigin: '100% 0%', easing: 'cubic-bezier(.55, .055, .675, .19)', offset: 0 },
        { translate: y, scale: '0 ' + height, transformOrigin: '100% 0%', offset: .32 },
        { translate: next, scale: '0 ' + to.height, transformOrigin: '0% 0%', easing: 'cubic-bezier(.165, .84, .44, 1)', offset: .32 },
        { translate: next, scale: '1 ' + to.height, transformOrigin: '0% 0%', offset: 1 }
      ], 500);
    });
  });
}
