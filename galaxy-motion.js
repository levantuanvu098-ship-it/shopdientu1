/* Decorative video: pause when the tab is hidden, and honor motion/data
   preferences while keeping the static poster as the visual fallback. */
(() => {
  const video = document.getElementById('galaxyMotionVideo');
  if (!video) return;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const data = window.matchMedia('(prefers-reduced-data: reduce)');
  const update = () => {
    const still = motion.matches || data.matches || !!navigator.connection?.saveData;
    video.hidden = still;
    if (still || document.hidden) video.pause();
    else video.play().catch(() => { video.hidden = true; });
  };
  motion.addEventListener('change', update);
  data.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
})();
