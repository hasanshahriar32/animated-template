// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:grill
  motionKit.scene('grill', () => {
    const section = document.getElementById('grill');
    const nav = section.querySelector('.gr-nav');
    const items = [...nav.querySelectorAll('li')];
    const mark = nav.querySelector('.gr-index__mark');
    if (!mark || !items.length) throw new Error('grill: the index has no mark or no items');
    let active = 0;
    const place = () => {
      items.forEach((item, index) => item.classList.toggle('is-on', index === active));
      motionKit.set(mark, { translate: `0 ${items[active].offsetTop}px`, height: `${items[active].offsetHeight}px` });
    };
    nav.setAttribute('data-on', '');
    motionKit.measure(place);
    section.querySelectorAll('.gr-row').forEach((row, index) => {
      motionKit.track(row, 'top 55%', 'bottom 55%', progress => {
        if (progress > 0 && progress < 1 && active !== index) { active = index; place(); }
      });
    });
  });

  // scene-script:night
  motionKit.scene('night', () => {
    const section = document.getElementById('night');
    const sticky = section.querySelector('.nt-sticky');
    const main = section.querySelector('.nt-cell--main');
    const others = [...section.querySelectorAll('.nt-cell')].filter(cell => cell !== main);
    if (!sticky || !main) throw new Error('night: no .nt-sticky or .nt-cell--main');
    motionKit.measure(() => {
      const x = main.offsetLeft + main.offsetWidth / 2, y = main.offsetTop + main.offsetHeight / 2;
      motionKit.set(main, { '--night-cover': Math.max(sticky.clientWidth / main.offsetWidth, sticky.clientHeight / main.offsetHeight) * 1.04 });
      others.forEach(cell => motionKit.set(cell, {
        '--night-x': `${(cell.offsetLeft + cell.offsetWidth / 2 - x) * .9}px`,
        '--night-y': `${(cell.offsetTop + cell.offsetHeight / 2 - y) * .9}px`
      }));
    });
  });

  // scene-script:table
  motionKit.scene('table', () => {
    const section = document.getElementById('table');
    const stage = section.querySelector('.tb-stage');
    const sticky = section.querySelector('.tb-sticky');
    const steps = section.querySelector('.tb-steps');
    if (!stage || !sticky || !steps) throw new Error('table: no .tb-stage, .tb-sticky or .tb-steps');
    let top = 0, length = 1;
    motionKit.measure(() => { top = parseFloat(getComputedStyle(sticky).top); length = innerHeight * 1.4; });
    motionKit.track(stage, 'top 100%', 'bottom 0%', () => {
      const progress = (top - stage.getBoundingClientRect().top) / length;
      if (progress > 0) steps.setAttribute('data-lit', progress < .17 ? '1' : progress < .5 ? '2' : progress < .83 ? '3' : '4');
      else steps.removeAttribute('data-lit');
    });
  });

  // scene-script:journey
  motionKit.scene('journey', () => {
    const section = document.getElementById('journey');
    const track = section.querySelector('.jr-track');
    const rail = section.querySelector('.jr-rail');
    const photos = [...section.querySelectorAll('.jr-ph')].slice(1);
    if (!track || !rail) throw new Error('journey: no .jr-track or .jr-rail');
    motionKit.measure(() => {
      const distance = Math.max(1, track.offsetWidth - rail.offsetWidth);
      motionKit.set(section, { '--journey-distance': `${distance}px` });
      const moved = track.getBoundingClientRect().left - motionKit.box(track).x;
      photos.forEach(photo => {
        const left = photo.getBoundingClientRect().left - moved;
        motionKit.set(photo, { '--journey-from': (left - innerWidth * .96) / distance, '--journey-to': (left - innerWidth * .7) / distance });
      });
    });
  });

  // scene-script:contact
  motionKit.scene('contact', () => {
    const title = document.querySelector('#contact .ct-title');
    for (let index = 0; index < 2; index++) {
      const slice = title.cloneNode(true);
      slice.removeAttribute('id');
      slice.setAttribute('aria-hidden', 'true');
      slice.inert = true;
      slice.classList.add('is-slice');
      title.parentNode.append(slice);
    }
  });
}
