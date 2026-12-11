// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:cellar
  motionKit.scene('cellar', () => {
    const section = document.getElementById('cellar');
    const photos = section.querySelectorAll('.cellar__photo');
    const steps = section.querySelectorAll('.cellar__step');
    const last = steps[Math.min(photos.length, steps.length) - 1];
    motionKit.measure(() => motionKit.set(section, { '--cellar-length': `${Math.max(1, last.offsetTop - steps[0].offsetTop)}px` }));
  });

  // scene-script:farms
  motionKit.scene('farms', () => {
    const section = document.getElementById('farms');
    const stage = section.querySelector('.farms__stage');
    const track = section.querySelector('.farms__track');
    const photos = [...section.querySelectorAll('.farms__photo img')];
    motionKit.measure(() => {
      const width = stage.clientWidth;
      const travel = Math.max(1, track.scrollWidth - width);
      motionKit.set(section, { '--farms-travel': `${travel}px` });
      const x = motionKit.box(stage).x;
      photos.forEach(photo => {
        const frame = motionKit.box(photo.parentElement);
        const enter = frame.x - x - width, leave = frame.x - x + frame.w;
        const at = position => -7 + 14 * (position - enter) / (leave - enter);
        const start = Math.min(travel - 1, Math.max(0, enter)), end = Math.max(start + 1, Math.min(travel, leave));
        motionKit.set(photo, { '--farms-photo-start': `${start}px`, '--farms-photo-end': `${end}px`, '--farms-photo-from': `${at(start)}%`, '--farms-photo-to': `${at(end)}%` });
      });
    });
  });
}
