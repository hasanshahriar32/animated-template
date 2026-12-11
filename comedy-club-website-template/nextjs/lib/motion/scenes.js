// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:alumni
  motionKit.scene('alumni', () => {
    const section = document.getElementById('alumni');
    const stage = section.querySelector('.al__stage');
    const track = section.querySelector('.al__track');
    const line = section.querySelector('.al__line');
    const comics = [...section.querySelectorAll('.al__comic')];
    const pics = comics.map(comic => comic.querySelector('.al__pic'));
    if (!stage || !track || !line || !comics.length || pics.some(pic => !pic)) throw new Error('alumni: missing nodes');
    const held = matchMedia('(min-width: 901px)');
    const lifts = comics.map(() => 0);
    let boxes = [];
    motionKit.measure(() => {
      const frame = stage.getBoundingClientRect();
      boxes = pics.map((pic, index) => {
        const box = pic.getBoundingClientRect();
        return { x: box.left - frame.left, y: box.top - frame.top - lifts[index], w: box.width, h: box.height };
      });
    });
    const render = progress => {
      const span = progress * (boxes.length - 1);
      const from = Math.min(Math.floor(span), boxes.length - 1);
      const to = Math.min(from + 1, boxes.length - 1);
      const t = span - from;
      const a = boxes[from], b = boxes[to];
      const x = a.x + a.w / 2 + (b.x + b.w / 2 - a.x - a.w / 2) * t;
      const y = a.y + a.h / 2 + (b.y + b.h / 2 - a.y - a.h / 2) * t;
      boxes.forEach((box, index) => {
        const lit = Math.max(0, 1 - Math.hypot(x - box.x - box.w / 2, y - box.y - box.h / 2) / (box.w * 1.1));
        lifts[index] = -14 * lit;
        motionKit.set(pics[index], { '--al-x': `${(x - box.x).toFixed(1)}px`, '--al-y': `${(y - box.y).toFixed(1)}px`, '--al-r': `${(box.w * .62).toFixed(1)}px`, '--al-lit': lit.toFixed(3) });
        motionKit.set(comics[index], { translate: `0 ${lifts[index].toFixed(2)}px` });
      });
    };
    motionKit.track(track, 'top top', 'bottom bottom', progress => { if (held.matches) render(progress); });
    motionKit.track(line, 'top 55%', 'bottom 55%', progress => { if (!held.matches) render(progress); });
  });

  // scene-script:bar
  motionKit.scene('bar', () => {
    const section = document.getElementById('bar');
    const pin = section.querySelector('.br__pin');
    const row = section.querySelector('.br__row');
    const cards = [...section.querySelectorAll('.br__card')];
    const leans = cards.map(card => card.querySelector('.br__lean'));
    if (!pin || !row || !cards.length || leans.some(lean => !lean)) throw new Error('bar: missing nodes');
    const clamp = (low, high, value) => Math.min(high, Math.max(low, value));
    motionKit.measure(() => {
      const view = pin.clientWidth;
      const distance = Math.max(0, row.scrollWidth - view);
      const origin = row.getBoundingClientRect().left;
      motionKit.set(section, { '--bar-distance': `${distance}px` });
      cards.forEach(card => {
        const img = card.querySelector('.br__pic img');
        if (!img) return;
        const left = card.getBoundingClientRect().left - origin;
        const start = left - view, end = left - view * .7;
        const a = clamp(0, distance, start), b = clamp(0, distance, end);
        const rest = at => 1 - clamp(0, 1, (at - start) / (end - start));
        motionKit.set(img, { '--bar-img-a': `${a}px`, '--bar-img-b': `${Math.max(b, a + 1)}px`, '--bar-img-from': rest(a).toFixed(4), '--bar-img-to': rest(b).toFixed(4) });
      });
    });
    let skew = 0, since = 0, last = -1, lastY = scrollY, lastTime = performance.now(), plays = [];
    motionKit.track(section, 'top top', 'bottom bottom', progress => {
      const now = performance.now();
      const speed = now > lastTime ? (scrollY - lastY) / (now - lastTime) * 1000 : 0;
      lastY = scrollY;
      lastTime = now;
      if (progress === last) return;
      last = progress;
      const lean = clamp(-9, 9, speed / -280);
      const left = skew * (1 - Math.min(1, (now - since) / 900)) ** 4;
      if (Math.abs(lean) <= Math.abs(left)) return;
      skew = lean;
      since = now;
      plays.forEach(play => play.cancel());
      plays = leans.map(element => element.animate({ transform: [`skewX(${lean}deg)`, 'skewX(0deg)'] }, { duration: 900, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' }));
    });
  });

  // scene-script:visit
  motionKit.scene('visit', () => {
    const section = document.getElementById('visit');
    const word = section.querySelector('.vs__word');
    if (!section.querySelector('.vs__blob') || !word) throw new Error('visit: missing nodes');
    motionKit.measure(() => motionKit.set(section, { '--visit-blob-x': `${word.offsetLeft + word.offsetWidth / 2}px`, '--visit-blob-y': `${word.offsetTop + word.offsetHeight * .55}px` }));
  });
}
