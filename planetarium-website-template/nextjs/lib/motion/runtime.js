// The page script of the HTML version, unchanged, wrapped in a function so it runs once after hydration.
// It handles the scroll motion (copies, reveals, split text, loops, the hiding bar, smooth wheel scrolling) and
// changes the DOM itself: keep the elements it touches out of React state.
export function startRuntime() {

  // atom-script:m-text-3
  window.motionKit?.measure(() => document.querySelectorAll('[data-8b-motion~="spread"]').forEach(heading => {
    const box = motionKit.box(heading);
    heading.querySelectorAll(".w").forEach(word => {
      const own = motionKit.box(word);
      motionKit.set(word, { "--motion-spread-x": `${(box.x + box.w / 2 - own.x - own.w / 2) * 0.6}px`, "--motion-spread-y": `${(box.y + box.h / 2 - own.y - own.h / 2) * 0.6}px` });
    });
  }));
}
