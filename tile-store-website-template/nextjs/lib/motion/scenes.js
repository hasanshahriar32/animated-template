// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:bonds
  motionKit.scene('bonds', () => {
    const section = document.getElementById('bonds');
    const names = Array.from(section.querySelectorAll('.bd__name'));
    const show = index => names.forEach((name, i) => name.toggleAttribute('data-active', i === index));
    motionKit.track(section.querySelector('.bd__track'), 'top 0%', 'bottom 100%', progress => show(progress < .34 ? 0 : progress < .68 ? 1 : 2));
  });

  // scene-script:rooms
  motionKit.scene('rooms', () => {
    const section = document.getElementById('rooms');
    const items = Array.from(section.querySelectorAll('.rm__item'));
    const marker = section.querySelector('.rm__marker');
    const place = index => items[index].offsetTop - items[0].offsetTop;
    motionKit.measure(() => motionKit.set(marker, {
      height: `${items[0].offsetHeight}px`, top: `${items[0].offsetTop}px`,
      '--rooms-at-1': `${place(1)}px`, '--rooms-at-2': `${place(2)}px`, '--rooms-at-3': `${place(3)}px`
    }));
  });

  // scene-script:glazes
  motionKit.scene('glazes', () => {
    const section = document.getElementById('glazes');
    const stage = section.querySelector('.gz__stage');
    const rail = section.querySelector('.gz__rail');
    const bays = Array.from(section.querySelectorAll('.gz__bay'));
    motionKit.measure(() => {
      const width = stage.clientWidth, travel = Math.max(0, rail.scrollWidth - width);
      motionKit.set(section, { '--gz-travel': `${travel}px` });
      bays.forEach(bay => {
        const from = width * .98, to = Math.max(width * .6, bay.offsetLeft - travel), span = Math.max(1, from - to);
        motionKit.set(bay, { '--gz-rise-at': (from - bay.offsetLeft) / span, '--gz-rise-by': travel / span });
      });
    });
  });

  // scene-script:service
  motionKit.scene('service', () => {
    const section = document.getElementById('service');
    const list = section.querySelector('.sv__steps');
    const steps = Array.from(section.querySelectorAll('.sv__step'));
    const last = steps.length - 1;
    const wide = matchMedia('(min-width: 900px)');
    const light = progress => {
      const index = progress > 0 ? Math.min(last, Math.round(progress * last)) : -1;
      steps.forEach((step, i) => { step.toggleAttribute('data-on', index >= 0 && i <= index); step.toggleAttribute('data-now', i === index); });
    };
    motionKit.measure(() => motionKit.set(section, {
      '--service-x': `${steps[last].offsetLeft - steps[0].offsetLeft}px`,
      '--service-y': `${steps[last].offsetTop - steps[0].offsetTop}px`
    }));
    motionKit.track(list, 'top 75%', 'bottom 45%', progress => { if (wide.matches) light(progress); });
    motionKit.track(list, 'top 70%', 'bottom 55%', progress => { if (!wide.matches) light(progress); });
  });
}
