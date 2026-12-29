/* Only animate the silent featured edit while its page is visible. */
(() => {
  const video = document.getElementById('featuredEditVideo');
  const page = document.getElementById('page-promotions');
  if (!video || !page) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  function sync() {
    if (visible && page.classList.contains('active') && !document.hidden && !motion.matches && !document.documentElement.classList.contains('lite-mode')) {
      video.play().catch(() => {}); // Autoplay may be blocked; the poster remains visible.
    } else video.pause();
  }
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    sync();
  }, {threshold: .1}).observe(video);
  document.addEventListener('visibilitychange', sync);
  motion.addEventListener('change', sync);
  // SPA navigation changes .active without a document visibility change.
  new MutationObserver(sync).observe(page, {attributes:true, attributeFilter:['class']});
})();
