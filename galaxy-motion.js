/* Decorative video: pause when the tab is hidden, and honor motion/data
   preferences while keeping the static poster as the visual fallback. */
(() => {
  const video = document.getElementById('galaxyMotionVideo');
  if (!video) return;
  // Cap the film at the navigation's bottom edge, including compact phones.
  // It scrolls away with the masthead and never paints behind catalog content.
  const film = document.getElementById('galaxyFilm');
  const nav = document.querySelector('.main-nav');
  const fitMasthead = () => {
    if (nav) film.style.height = `${Math.ceil(nav.getBoundingClientRect().bottom + window.scrollY)}px`;
  };
  fitMasthead();
  window.addEventListener('resize', fitMasthead, { passive: true });
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const data = window.matchMedia('(prefers-reduced-data: reduce)');
  let visible = false;
  const update = () => {
    const still = motion.matches || data.matches || document.documentElement.classList.contains('lite-mode');
    video.hidden = still;
    if (still || document.hidden || !visible) video.pause();
    else if (video.paused) video.play().catch(() => { video.hidden = true; });
  };
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    update();
  }, { threshold: .01 }).observe(film);
  motion.addEventListener('change', update);
  data.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
})();
