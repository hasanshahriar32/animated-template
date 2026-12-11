// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:rooms
  motionKit.scene('rooms', () => {
    const section = document.getElementById('rooms');
    const plan = section.querySelector('.rm-plan');
    const lamp = section.querySelector('.rm-lamp');
    const rooms = [...section.querySelectorAll('.rm-room')];
    motionKit.measure(() => {
      const box = plan.getBoundingClientRect();
      const vars = {};
      rooms.forEach((room, index) => {
        const rect = room.getBoundingClientRect();
        const x = rect.left - box.left + rect.width / 2 - lamp.offsetWidth / 2;
        vars[`--rooms-lamp-x${index}`] = `${x}px`;
        vars[`--rooms-lamp-y${index}`] = `${rect.top - box.top + rect.height / 2 - lamp.offsetHeight / 2}px`;
        if (!index) vars['--rooms-lamp-from'] = `${x - plan.offsetWidth * 0.25}px`;
      });
      motionKit.set(lamp, vars);
    });
  });

  // scene-script:screening
  motionKit.scene('screening', () => {
    const section = document.getElementById('screening');
    const stage = section.querySelector('.sc-stage');
    const cell = section.querySelector('.sc-cell[data-area="tc"]');
    const title = cell.querySelector('.sc-title');
    motionKit.measure(() => motionKit.set(title, {
      '--screening-title-x': `${stage.offsetWidth / 2 - (cell.offsetLeft + title.offsetLeft + title.offsetWidth / 2)}px`,
      '--screening-title-y': `${cell.offsetTop + title.offsetTop + title.offsetHeight / 2}px`,
      '--screening-stage-h': `${stage.offsetHeight}px`
    }));
  });

  // scene-script:pass
  motionKit.scene('pass', () => {
    const cards = [...document.querySelectorAll('#pass .ps-card')];
    motionKit.measure(() => cards.forEach((card, index) => motionKit.set(card, { '--pass-stack-y': `${cards[0].offsetTop - card.offsetTop + index * 10}px` })));
  });
}
