// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:programs-deal
  motionKit.scene('programs-deal', () => {
    const deck = document.querySelector('#programs .deck');
    const cards = [...deck.querySelectorAll('.program')];
    const mid = (cards.length - 1) / 2;
    motionKit.measure(() => {
      const d = motionKit.box(deck);
      cards.forEach((card, index) => {
        const c = motionKit.box(card);
        motionKit.set(card, { '--programs-x': `${d.x + d.w / 2 - c.x - c.w / 2}px`, '--programs-y': `${d.y + d.h / 2 - c.y - c.h / 2 + (index - mid) * -4}px` });
      });
    });
  });

  // scene-script:masterclass-zoom
  motionKit.scene('masterclass-zoom', () => {
    const section = document.getElementById('masterclasses');
    const hold = section.querySelector('.mc__hold');
    const stage = section.querySelector('.mc__stage');
    const ticket = section.querySelector('.ticket--featured');
    const photo = ticket.querySelector('.ticket__photo');
    const inStage = () => {
      let x = 0, y = 0, node = photo;
      while (node && node !== stage) {
        x += node.offsetLeft; y += node.offsetTop;
        const parent = node.offsetParent;
        if (parent && parent !== stage) { x += parent.clientLeft; y += parent.clientTop; }
        node = parent;
      }
      return { cx: x + photo.offsetWidth / 2, cy: y + photo.offsetHeight / 2, w: photo.offsetWidth, h: photo.offsetHeight };
    };
    motionKit.measure(() => {
      const p = inStage();
      const vw = document.documentElement.clientWidth, vh = innerHeight;
      const cover = vw < 768 ? Math.max(vw / p.w, vh * 0.78 / p.h) : Math.max(vw / p.w, vh / p.h) * 1.04;
      motionKit.set(photo, { '--masterclasses-x': `${stage.offsetWidth / 2 - p.cx}px`, '--masterclasses-y': `${vh / 2 - p.cy}px`, '--masterclasses-scale': cover });
    });
    ticket.addEventListener('focusin', () => {
      const end = motionKit.box(hold).y + hold.offsetHeight - innerHeight;
      if (scrollY < end) scrollTo(0, end);
    });
  });

  // scene-script:covers-iris
  motionKit.scene('covers-iris', () => {
    document.querySelectorAll('#covers .track').forEach(row => {
      motionKit.track(row, 'top 60%', 'bottom 60%', () => {
        const box = row.getBoundingClientRect(), line = innerHeight * 0.6;
        row.classList.toggle('is-active', box.top <= line && box.bottom + 12 > line);
      });
    });
  });

  // scene-script:path-hop
  motionKit.scene('path-hop', () => {
    const section = document.getElementById('path');
    const slots = [...section.querySelectorAll('.stair__slot')];
    const marker = section.querySelector('.path__marker');
    motionKit.measure(() => {
      const centre = slot => { const b = motionKit.box(slot); return { x: b.x + b.w / 2, y: b.y + b.h / 2 }; };
      const last = centre(slots[slots.length - 1]);
      const at = slots.map(slot => { const c = centre(slot); return { x: c.x - last.x, y: c.y - last.y }; });
      const vars = {};
      at.forEach((point, index) => {
        vars[`--path-x${index}`] = `${point.x}px`; vars[`--path-y${index}`] = `${point.y}px`;
        const next = at[index + 1];
        if (next) { vars[`--path-tx${index}`] = `${(point.x + next.x) / 2}px`; vars[`--path-ty${index}`] = `${Math.min(point.y, next.y) - 90}px`; }
      });
      motionKit.set(marker, vars);
    });
  });

  // scene-script:pricing-bridges
  motionKit.scene('pricing-bridges', () => {
    const plans = document.querySelector('#pricing .plans');
    const cards = [...plans.querySelectorAll('.plan')];
    const middle = cards[Math.floor(cards.length / 2)];
    motionKit.measure(() => {
      const a = motionKit.box(middle);
      cards.forEach(card => {
        const b = motionKit.box(card);
        motionKit.set(card, { '--pricing-x': `${(a.x + a.w / 2 - b.x - b.w / 2) * 0.86}px`, '--pricing-y': `${(a.y + a.h / 2 - b.y - b.h / 2) * 0.86}px` });
      });
    });
  });

  // scene-script:contact-fold
  motionKit.scene('contact-fold', () => {
    const cascade = document.querySelector('#contact .contact__cascade');
    const squares = [...cascade.querySelectorAll('.contact__sq')];
    motionKit.measure(() => {
      const width = cascade.offsetWidth;
      squares.forEach(square => {
        const k = Number(getComputedStyle(square).getPropertyValue('--i')) || 0;
        motionKit.set(square, { '--contact-x': `${k * width * 0.07}px`, '--contact-y': `${(k % 2 ? -1 : 1) * k * 12}px` });
      });
    });
  });
}
