// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:packs
  motionKit.scene('packs', () => {
    const week = document.querySelector('#packs .packs__week');
    const body = week.querySelector('tbody');
    const seal = week.querySelector('.packs__seal');
    motionKit.measure(() => motionKit.set(seal, { '--packs-seal-from': body.getBoundingClientRect().top - week.getBoundingClientRect().top - seal.offsetTop + 'px' }));
    motionKit.track(week, 'top 100%', 'top 100%', progress => { if (progress) week.classList.add('packs__week--sealing'); });
  });

  // scene-script:shop
  motionKit.scene('shop', () => {
    document.getElementById('shop').addEventListener('animationend', event => {
      if (event.animationName === 'motion-tabopen-clippath') event.target.removeAttribute('data-8b-motion');
    });
  });

  // scene-script:delivery
  motionKit.scene('delivery', () => {
    const section = document.getElementById('delivery');
    const runway = section.querySelector('.delivery__runway');
    const stage = section.querySelector('.delivery__stage');
    const track = section.querySelector('.delivery__track');
    motionKit.measure(() => {
      const style = getComputedStyle(stage);
      const travel = track.scrollWidth - (stage.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight));
      motionKit.set(runway, { '--delivery-travel': Math.max(1, travel) + 'px' });
    });
  });
}
