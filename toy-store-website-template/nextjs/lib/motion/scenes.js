// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:shelves
  motionKit.scene('shelves', () => {
    const section = document.getElementById('shelves');
    const view = section.querySelector('.sh-view');
    const track = section.querySelector('.sh-track');
    const list = section.querySelector('.sh-list');
    if (!view || !track || !list) throw new Error('shelves: track missing');
    motionKit.measure(() => {
      const style = getComputedStyle(track);
      const visible = track.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      motionKit.set(section, { '--shelves-distance': Math.max(0, list.scrollWidth - visible) + 'px' });
    });
    let lastY = scrollY, lastTime = performance.now(), lean;
    motionKit.track(section, 'top top', 'bottom bottom', () => {
      const y = scrollY, time = performance.now();
      if (y !== lastY && time > lastTime && Math.abs(view.getBoundingClientRect().top) < 1) {
        const tilt = Math.max(-11, Math.min(11, (y - lastY) / ((time - lastTime) / 1000) / 200));
        const from = parseFloat(getComputedStyle(list).getPropertyValue('--shelves-lean')) || 0;
        lean?.cancel();
        lean = list.animate([
          { '--shelves-lean': from, easing: 'cubic-bezier(.4, .7, .7, 1)' },
          { '--shelves-lean': from + (tilt - from) * .746, offset: .225, easing: 'cubic-bezier(.165, .84, .44, 1)' },
          { '--shelves-lean': 0 }
        ], 710);
      }
      lastY = y;
      lastTime = time;
    });
  });

  // scene-script:squad
  motionKit.scene('squad', () => {
    const deck = document.querySelector('#squad .sq-deck');
    const cards = deck ? [...deck.querySelectorAll('.sq-card')] : [];
    if (cards.length < 2) throw new Error('squad: deck missing');
    motionKit.measure(() => {
      const mid = (cards.length - 1) / 2;
      cards.forEach((card, i) => motionKit.set(card, {
        '--squad-x': deck.clientWidth / 2 - (card.offsetLeft + card.offsetWidth / 2) + (i - mid) * 14 + 'px',
        '--squad-y': (deck.clientHeight / 2 - (card.offsetTop + card.offsetHeight / 2)) * .7 + Math.abs(i - mid) * 10 + 'px'
      }));
    });
  });

  // scene-script:tinker
  motionKit.scene('tinker', () => {
    const run = document.querySelector('#tinker .tk-run');
    const path = run && run.querySelector('.tk-ribbon path');
    const ball = run && run.querySelector('.tk-ball');
    const sessions = run ? [...run.querySelectorAll('.tk-session')] : [];
    if (!path || !ball || !sessions.length) throw new Error('tinker: run missing');
    let stops = [];
    motionKit.measure(() => {
      stops = (run.dataset.stops || '').split(',').map(Number);
      motionKit.set(ball, { '--tinker-path': `path("${path.getAttribute('d')}")` });
    });
    motionKit.track(run, 'top 62%', 'bottom 72%', progress => sessions.forEach((session, i) => session.classList.toggle('is-waiting', progress < (stops[i] ?? 0) - .004)));
  });

  // scene-script:gifts
  motionKit.scene('gifts', () => {
    const card = document.querySelector('#gifts .gf-card');
    const burst = card && card.querySelector('.gf-burst');
    if (!burst) throw new Error('gifts: burst missing');
    motionKit.measure(() => motionKit.set(burst, { '--gifts-cover': 3.2 * Math.hypot(card.clientWidth, card.clientHeight) / Math.max(40, burst.clientWidth) }));
  });
}
