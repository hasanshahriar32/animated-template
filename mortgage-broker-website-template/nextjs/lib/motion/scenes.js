// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:switch
  motionKit.scene('switch', () => {
    const section = document.getElementById('switch');
    const track = section.querySelector('.switch__track');
    motionKit.measure(() => motionKit.set(section, { '--switch-distance': Math.max(1, track.scrollWidth - innerWidth) + 'px' }));
  });
}
