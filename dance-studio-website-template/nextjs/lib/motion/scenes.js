// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:styles
  motionKit.scene('styles', () => {
    const cast = document.querySelector('#styles .st__cast');
    const photos = [...cast.querySelectorAll('.st__photo')];
    const phone = matchMedia('(max-width: 899px)');
    motionKit.measure(() => {
      const cw = cast.offsetWidth, ch = cast.offsetHeight;
      photos.forEach(photo => {
        const w = photo.offsetWidth, h = photo.offsetHeight;
        motionKit.set(photo, {
          '--styles-x': cw / 2 - (photo.offsetLeft + w / 2) + 'px',
          '--styles-y': ch / 2 - (photo.offsetTop + h / 2) + 'px',
          '--styles-scale': Math.min((cw * (phone.matches ? 0.5 : 0.6)) / w, (ch * 0.62) / h)
        });
      });
    });
  });

  // scene-script:first-class
  motionKit.scene('first-class', () => {
    const section = document.getElementById('first-class');
    const map = section.querySelector('.fc__map');
    const svg = section.querySelector('.fc__path');
    const path = svg.querySelector('path');
    const bar = section.querySelector('.fc__line');
    const walker = section.querySelector('.fc__walker');
    const steps = [...section.querySelectorAll('.fc__step')];
    const marks = steps.map(step => step.querySelector('.fc__num'));
    const desk = matchMedia('(min-width: 900px)');
    const total = path.getTotalLength();
    const end = path.getPointAtLength(total);
    const samples = Array.from({ length: 161 }, (_, s) => path.getPointAtLength((total * s) / 160));
    const { width: unitsX, height: unitsY } = svg.viewBox.baseVal;
    let reach = [], sx = 1, sy = 1, travel = 0;
    motionKit.measure(() => {
      if (desk.matches) {
        const box = svg.getBoundingClientRect();
        sx = box.width / unitsX;
        sy = box.height / unitsY;
        reach = marks.map(mark => {
          const r = mark.getBoundingClientRect();
          const px = (r.left + r.width / 2 - box.left) / sx, py = (r.top + r.height / 2 - box.top) / sy;
          let best = 0, bestD = Infinity;
          samples.forEach((p, s) => {
            const d = (p.x - px) ** 2 + (p.y - py) ** 2;
            if (d < bestD) { bestD = d; best = s / 160; }
          });
          return best;
        });
      } else {
        const origin = map.getBoundingClientRect().top;
        travel = bar.offsetHeight;
        reach = marks.map(mark => {
          const r = mark.getBoundingClientRect();
          return Math.min(1, Math.max(0, (r.top + r.height / 2 - origin - bar.offsetTop) / travel));
        });
      }
    });
    motionKit.track(map, 'top 70%', 'bottom 75%', progress => {
      if (desk.matches) {
        const p = path.getPointAtLength(total * progress);
        walker.style.translate = (p.x - end.x) * sx + 'px ' + (p.y - end.y) * sy + 'px';
      } else {
        walker.style.translate = '0px ' + (progress - 1) * travel + 'px';
      }
      steps.forEach((step, i) => step.classList.toggle('is-waiting', progress < (reach[i] ?? 0) - 0.005));
    });
  });

  // scene-script:showcase
  motionKit.scene('showcase', () => {
    const section = document.getElementById('showcase');
    const pin = section.querySelector('.sh__pin');
    const track = section.querySelector('.sh__track');
    motionKit.measure(() => motionKit.set(section, { '--showcase-distance': Math.max(0, track.scrollWidth - pin.clientWidth) + 'px' }));
  });

  // scene-script:pricing
  motionKit.scene('pricing', () => {
    const passes = [...document.querySelectorAll('#pricing .pr__pass')];
    motionKit.measure(() => passes.forEach((pass, i) => motionKit.set(pass, {
      '--pricing-x': passes[0].offsetLeft - pass.offsetLeft + i * 14 + 'px',
      '--pricing-y': passes[0].offsetTop - pass.offsetTop + i * 10 + 'px'
    })));
  });

  // scene-script:contact
  motionKit.scene('contact', () => {
    const section = document.getElementById('contact');
    const disc = section.querySelector('.ct__disc');
    motionKit.measure(() => {
      const roll = section.offsetWidth - (motionKit.box(disc).x - motionKit.box(section).x);
      motionKit.set(disc, { '--contact-roll': roll + 'px', '--contact-turn': (roll / (disc.offsetWidth * Math.PI)) * 360 + 'deg' });
    });
  });
}
