// Vini website: header shadow, reveal-on-scroll, ripening grapes and the growing vine.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const header = document.querySelector('.site-header');
  const onScrollHeader = () => header && header.classList.toggle('scrolled', scrollY > 8);

  const targets = document.querySelectorAll('[data-reveal], .cluster');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      }
    }, { rootMargin: '0px 0px -18% 0px' });
    targets.forEach((el) => io.observe(el));
  } else {
    targets.forEach((el) => el.classList.add('in'));
  }

  const journey = document.querySelector('.journey');
  const growVine = () => {
    if (!journey) return;
    const rect = journey.getBoundingClientRect();
    const progress = (innerHeight * 0.72 - rect.top) / rect.height;
    journey.style.setProperty('--grow', Math.min(1, Math.max(0, progress)).toFixed(4));
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      onScrollHeader();
      if (!reduceMotion) growVine();
    });
  };

  if (journey && reduceMotion) journey.style.setProperty('--grow', '1');
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
})();
