// Shift the vanishing point with a fine pointer. Touch keeps the composed resting angle.
export function addPerspective(stage: HTMLElement) {
  const interactive = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  let frame = 0;
  function reset() {
    cancelAnimationFrame(frame);
    stage.style.removeProperty("--tilt-x");
    stage.style.removeProperty("--tilt-y");
  }
  stage.addEventListener("pointermove", ({ clientX, clientY }) => {
    if (!interactive.matches) return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = stage.getBoundingClientRect();
      stage.style.setProperty("--tilt-y", `${((clientX - rect.left) / rect.width - .5) * 13}deg`);
      stage.style.setProperty("--tilt-x", `${(.5 - (clientY - rect.top) / rect.height) * 10}deg`);
    });
  });
  stage.addEventListener("pointerleave", reset);
  interactive.addEventListener("change", reset);
}
