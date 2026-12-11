// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:making
  motionKit.scene('making', () => {
    const table = document.querySelector('#making .mk-table');
    const items = [...table.querySelectorAll('.mk-item')];
    motionKit.measure(() => items.forEach(item => motionKit.set(item, {
      '--making-x': table.offsetWidth / 2 - (item.offsetLeft + item.offsetWidth / 2) + 'px',
      '--making-y': table.offsetHeight / 2 - (item.offsetTop + item.offsetHeight / 2) + 'px'
    })));
  });

  // scene-script:kitchen
  motionKit.scene('kitchen', () => {
    const slab = document.querySelector('#kitchen .kt-slab');
    const days = [...slab.querySelectorAll('.kt-day')];
    motionKit.measure(() => {
      const left = slab.getBoundingClientRect().left;
      days.forEach(day => {
        const bowl = day.querySelector('.kt-bowl');
        const roll = day.getBoundingClientRect().left - left + parseFloat(getComputedStyle(day).paddingLeft) + bowl.offsetWidth;
        motionKit.set(bowl, { '--kitchen-roll': roll + 'px', '--kitchen-turn': roll / (bowl.offsetWidth / 2 || 1) * 180 / Math.PI + 'deg' });
      });
    });
  });

  // scene-script:fees
  motionKit.scene('fees', () => {
    const row = document.querySelector('#fees .fe-row');
    const plans = [...row.querySelectorAll('.fe-plan')];
    motionKit.measure(() => plans.forEach(plan => motionKit.set(plan, {
      '--fees-x': row.offsetWidth / 2 - (plan.offsetLeft + plan.offsetWidth / 2) + 'px',
      '--fees-y': row.offsetHeight / 2 - (plan.offsetTop + plan.offsetHeight / 2) + 'px'
    })));
  });
}
