// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:course
  motionKit.scene('course', () => {
    const section = document.getElementById('course');
    const stage = section.querySelector('.course__stage');
    const track = section.querySelector('.course__track');
    const planes = [...track.querySelectorAll('.mod__planes')];
    motionKit.measure(() => {
      const width = stage.clientWidth;
      const distance = Math.max(0, track.offsetWidth - width);
      motionKit.set(section, { '--course-distance': `${distance}px`, '--course-run': `${Math.round(distance * 1.15)}px` });
      planes.forEach(item => {
        const left = item.closest('.mod').offsetLeft;
        const start = distance ? (left - width) / distance : -2;
        const end = distance ? (left - width * 0.35) / distance : -1;
        const from = Math.min(Math.max(start, 0), 0.999);
        const to = Math.max(Math.min(end, 1), from + 0.001);
        const rest = at => 1 - Math.min(1, Math.max(0, (at - start) / (end - start)));
        motionKit.set(item, {
          '--course-plane-from': `${from * 100}%`,
          '--course-plane-to': `${to * 100}%`,
          '--course-plane-left': rest(from),
          '--course-plane-rest': rest(to)
        });
      });
    });
  });

  // scene-script:fees
  motionKit.scene('fees', () => {
    const plans = [...document.getElementById('fees').querySelectorAll('.plan')];
    motionKit.measure(() => {
      const oneRow = plans.every(plan => Math.abs(plan.offsetTop - plans[0].offsetTop) < 4);
      const pivot = oneRow ? plans[Math.floor(plans.length / 2)] : plans[0];
      plans.forEach((plan, index) => motionKit.set(plan, { '--fees-plan-x': `${pivot.offsetLeft - plan.offsetLeft}px`, '--fees-plan-y': `${pivot.offsetTop - plan.offsetTop + index * 10}px` }));
    });
  });
}
