// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:route
  motionKit.scene('route', () => {
    const section = document.getElementById('route');
    const track = section.querySelector('.route__track');
    const lifts = [...section.querySelectorAll('.place__lift')];
    let distance = 0;
    let centres = [];
    motionKit.measure(() => {
      distance = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
      centres = lifts.map(lift => lift.offsetLeft + lift.offsetWidth / 2);
      motionKit.set(section, { '--route-distance': distance + 'px' });
    });
    motionKit.track(section, 'top 0%', 'bottom 100%', () => {
      const length = Math.max(1, distance * 1.15);
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / length));
      const shift = -distance * progress;
      const height = Math.min(54, innerHeight * 0.06);
      const envelope = Math.sin(Math.PI * progress);
      lifts.forEach((lift, i) => {
        const offset = centres[i] + shift - innerWidth / 2;
        const calm = Math.min(1, Math.max(0, (Math.abs(offset) - innerWidth * 0.1) / (innerWidth * 0.25)));
        const phase = (offset / innerWidth) * Math.PI * 2.2 - progress * Math.PI * 1.5;
        lift.style.transform = `translateY(${Math.sin(phase) * height * envelope * calm}px) rotate(${Math.cos(phase) * 2.4 * envelope * calm}deg)`;
      });
    });
  });

  // scene-script:onboard
  motionKit.scene('onboard', () => {
    const section = document.getElementById('onboard');
    const stage = section.querySelector('.onboard__stage');
    const frame = section.querySelector('.onboard__window');
    const [lineA, lineB] = section.querySelectorAll('.onboard__line');
    const centreShift = line => frame.offsetLeft + frame.offsetWidth / 2 - (line.offsetLeft + line.offsetWidth / 2);
    motionKit.measure(() => {
      const size = parseFloat(getComputedStyle(lineA).fontSize);
      const width = frame.offsetWidth, height = frame.offsetHeight;
      const chipW = Math.min(width * 0.8, size * 2.6), chipH = Math.min(height * 0.8, size * 1.04);
      motionKit.set(section, {
        '--onboard-stage-h': stage.offsetHeight + 'px',
        '--onboard-chip-x': (width - chipW) / 2 + 'px',
        '--onboard-chip-y': (height - chipH) / 2 + 'px',
        '--onboard-a-x': centreShift(lineA) + 'px',
        '--onboard-b-x': centreShift(lineB) + 'px'
      });
    });
  });

  // scene-script:reviews
  motionKit.scene('reviews', () => {
    const section = document.getElementById('reviews');
    const hold = section.querySelector('.reviews__hold');
    const cards = [...section.querySelectorAll('.quote')];
    const last = cards.length - 1;
    const ease = t => t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) * (1 - t);
    const clamp = value => Math.min(1, Math.max(0, value));
    let height = 0;
    let travel = 0;
    motionKit.measure(() => {
      height = hold.offsetHeight;
      travel = innerHeight * 0.55 * last;
      motionKit.set(section, { '--reviews-hold-h': height + 'px', '--reviews-travel': travel + 'px' });
    });
    motionKit.track(section, 'top 0%', 'bottom 100%', () => {
      const time = clamp(((innerHeight - height) / 2 - section.getBoundingClientRect().top) / Math.max(1, travel)) * last;
      const step = Math.min(last, Math.floor(time));
      const eased = step + ease(time - step);
      cards.forEach((card, i) => {
        const away = i < last ? ease(clamp(time - i)) : 0;
        const place = Math.max(0, i - eased);
        const side = i % 2 ? 1 : -1;
        card.style.transform = `translate(${side * 115 * away}%, ${place * 16 - 40 * away}px) rotate(${side * 9 * away}deg) scale(${1 - place * 0.035})`;
        if (i < last) card.style.opacity = 1 - clamp((time - i - 0.4) / 0.45);
      });
    });
  });
}
