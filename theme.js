/* Theme + shared interactions */
(function () {
  const root = document.documentElement;
  const stored = localStorage.getItem('wy-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'light');
  root.setAttribute('data-theme', theme);

  // Update theme-color meta
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#12100e' : '#fcfaf6';

  window.toggleTheme = function () {
    const current = root.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('wy-theme', next);
    if (meta) meta.content = next === 'dark' ? '#12100e' : '#fcfaf6';
  };

  // Header scroll state
  const hd = document.getElementById('hd');
  if (hd) {
    let ticking = false;
    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(() => {
          hd.classList.toggle('s', window.scrollY > 40);
          ticking = false;
        });
        ticking = true;
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile menu
  const mn = document.getElementById('mn');
  if (mn && hd) {
    const setOpen = (open) => {
      hd.classList.toggle('o', open);
      document.body.classList.toggle('mo', open);
      mn.setAttribute('aria-expanded', open);
    };
    mn.addEventListener('click', () => setOpen(!hd.classList.contains('o')));
    document.querySelectorAll('#nv a').forEach(a => {
      a.addEventListener('click', () => setOpen(false));
    });
  }

  // Reveal animations
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('on');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));
})();
