// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const screen = document.querySelector('#opening .op-screen');
    const photo = screen.querySelector('.op-photo');
    const title = screen.querySelector('.op-title');
    const band = screen.querySelector('.op-band');
    const lines = [...document.querySelectorAll('.page-grid i')];
    const drift = element => element.querySelector('.op-photo__drift').getAnimations()[0];
    const strips = [0, 1, 2, 3].map(i => {
      const strip = photo.cloneNode(true);
      strip.classList.add('op-strip');
      strip.setAttribute('aria-hidden', 'true');
      strip.querySelectorAll('img').forEach(img => { img.alt = ''; img.removeAttribute('fetchpriority'); });
      const copy = title.cloneNode(true);
      copy.removeAttribute('id');
      copy.classList.add('op-title--copy');
      strip.appendChild(copy);
      screen.appendChild(strip);
      motionKit.set(strip, { '--opening-order': String(3 - i) });
      const loop = drift(strip), source = drift(photo);
      if (loop && source) loop.currentTime = source.currentTime;
      return strip;
    });
    const statement = document.querySelector('#opening .op-statement');
    const channels = color => color.match(/[0-9.]+/g).slice(0, 3).map(Number);
    const ink = channels(getComputedStyle(statement).color), paper = channels(getComputedStyle(document.querySelector('#opening .op-about')).backgroundColor);
    motionKit.set(statement, { '--opening-ink': 'rgb(' + ink.join(' ') + ')', '--opening-pale': 'rgb(' + paper.map((value, i) => value + (ink[i] - value) * .22).join(' ') + ')' });
    const dim = document.createElement('div');
    dim.className = 'op-dim';
    screen.appendChild(dim);
    motionKit.measure(() => {
      const edges = [0, lines[1].offsetLeft, lines[2].offsetLeft, lines[3].offsetLeft, screen.offsetWidth];
      const top = screen.offsetHeight - band.offsetHeight;
      strips.forEach((strip, i) => {
        motionKit.set(strip, { '--opening-top': top + 'px', '--opening-left': edges[i] + 'px', '--opening-right': edges[4] - edges[i + 1] + 'px' });
        motionKit.set(strip.querySelector('.op-title--copy'), { left: title.offsetLeft + 'px', top: title.offsetTop + 'px', width: title.offsetWidth + 'px' });
      });
    });
  });

  // scene-script:commissions
  motionKit.scene('commissions', () => {
    const section = document.getElementById('commissions');
    const stick = section.querySelector('.cm-stick');
    const rooms = [...section.querySelectorAll('.cm-room')];
    const cards = [...section.querySelectorAll('.cm-card')];
    motionKit.measure(() => {
      const width = stick.offsetWidth, height = stick.offsetHeight;
      for (let i = 1; i < Math.min(rooms.length, cards.length); i++) {
        const frame = cards[i].querySelector('.m-surface__photo') || cards[i];
        const left = frame.getBoundingClientRect().left;
        const top = height * .78 + frame.offsetTop - cards[i].offsetTop;
        const bottom = Math.max(0, height - top - frame.offsetHeight);
        motionKit.set(rooms[i], { '--commissions-from': `inset(${top.toFixed(1)}px ${Math.max(0, width - left - frame.offsetWidth).toFixed(1)}px ${bottom.toFixed(1)}px ${left.toFixed(1)}px)` });
      }
    });
  });

  // scene-script:process
  motionKit.scene('process', () => {
    const section = document.getElementById('process');
    const pin = section.querySelector('.pr-pin');
    const track = section.querySelector('.pr-track');
    const steps = [...track.querySelectorAll('.pr-step')];
    motionKit.measure(() => {
      motionKit.set(section, { '--process-travel': Math.max(0, track.scrollWidth - pin.clientWidth) + 'px' });
      steps.forEach(step => {
        const photo = step.querySelector('.pr-step__photo');
        if (!photo) return;
        const start = step.offsetLeft - 1.02 * innerWidth, end = step.offsetLeft - .8 * innerWidth;
        const reached = Math.min(1, Math.max(0, -start / (end - start)));
        motionKit.set(photo, { '--process-scale': String(.72 + .28 * reached), '--process-start': Math.max(0, start) + 'px', '--process-end': Math.max(1, end) + 'px' });
      });
    });
  });

  // scene-script:glazes
  motionKit.scene('glazes', () => {
    const section = document.getElementById('glazes');
    const read = (element, ground, ink, n) => {
      const style = getComputedStyle(element);
      motionKit.set(section, { [`--glazes-ground-${n}`]: style.getPropertyValue(ground).trim(), [`--glazes-ink-${n}`]: style.getPropertyValue(ink).trim() });
    };
    read(section, '--color-1', '--color-2', 0);
    section.querySelectorAll('.gl-row').forEach((row, i) => read(row, '--gl-ground', '--gl-ink', i + 1));
  });

  // scene-script:makers
  motionKit.scene('makers', () => {
    const people = [...document.querySelectorAll('#makers .mk-person')];
    const photos = people.map(person => person.querySelector('.mk-photo'));
    const mid = Math.floor(photos.length / 2);
    people.forEach((person, i) => {
      motionKit.set(photos[i], { '--makers-z': String(i === mid ? 3 : 3 - Math.abs(i - mid)), '--makers-r': (i - mid) * 5 + 'deg' });
      motionKit.set(person.querySelector('.mk-text'), { '--makers-at': String(.65 + Math.abs(i - mid) * .08) });
    });
    motionKit.measure(() => photos.forEach(photo => motionKit.set(photo, { '--makers-x': photos[mid].offsetLeft - photo.offsetLeft + 'px', '--makers-y': photos[mid].offsetTop - photo.offsetTop + 'px' })));
  });

  // scene-script:contact
  motionKit.scene('contact', () => {
    const title = document.querySelector('#contact .ct-title');
    const words = [...title.querySelectorAll('.ct-word')];
    const lines = [...document.querySelectorAll('.page-grid i')];
    const heights = [150, 40, 220, 100];
    motionKit.measure(() => {
      const phone = matchMedia('(max-width: 760px)').matches;
      const titleLeft = title.getBoundingClientRect().left;
      words.forEach((word, i) => {
        const left = titleLeft + word.offsetLeft;
        const column = lines[i % 4] ? lines[i % 4].offsetLeft : left;
        const limit = (lines[4] ? lines[4].offsetLeft : innerWidth) - (left + word.offsetWidth);
        motionKit.set(word, { '--contact-x': (phone ? (i % 2 ? 1 : -1) * 18 : Math.min(column - left, limit)) + 'px', '--contact-y': (phone ? 40 + i * 46 : heights[i % 4]) + 'px' });
      });
    });
  });
}
