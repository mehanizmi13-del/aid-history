(() => {
  function activate(buttons, selected) {
    for (const button of buttons) {
      const current = button === selected;
      button.setAttribute('aria-pressed', String(current));
      document.getElementById(button.getAttribute('aria-controls')).hidden = !current;
    }
  }

  for (const selector of ['.archive-tabs button']) {
    const buttons = Array.from(document.querySelectorAll(selector));
    activate(buttons, buttons[0]);
    buttons.forEach(button => button.addEventListener('click', () => activate(buttons, button)));
  }

  const opening = document.querySelector('.opening');
  const stage = opening.querySelector('.opening-stage');
  const reading = document.querySelector('#rasskaz');
  const cover = stage.querySelector('.cover-copy');
  const team = stage.querySelector('.opening-team');
  const members = [...team.querySelectorAll('li')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const smooth = (p,a,b) => { const x = Math.min(1,Math.max(0,(p-a)/(b-a))); return x*x*(3-2*x); };
  let queued = false;
  let previous = -1;
  function drawOpening() {
    queued = false;
    const top = document.querySelector('.site-header').offsetHeight;
    const scroll = Math.max(0,top-opening.getBoundingClientRect().top);
    const distance = Math.max(1,opening.offsetHeight-stage.offsetHeight);
    // Reserve the extra 45svh at the end for the cheer, preserving the roster timing.
    const cheerHold = .45*(stage.offsetHeight+top);
    const p = motion.matches ? 0 : Math.min(1,scroll/Math.max(1,distance-cheerHold));
    const leaving = Math.min(1, Math.max(0,(top-stage.getBoundingClientRect().top)/stage.offsetHeight));
    const cheerEntry = smooth(p,.76,.86);
    stage.style.setProperty('--cheer',cheerEntry * (1-smooth(leaving,.10,.50)));
    stage.style.setProperty('--cheer-y',(-54 * (1-cheerEntry))+'svh');
    stage.style.setProperty('--paper-fade',motion.matches ? 0 : smooth(scroll/distance,.90,1)*.20 + .80*smooth(leaving,.10,.72));
    reading.style.setProperty('--title-rise', (motion.matches ? 0 : 18 * (1-smooth(leaving,0,.45))) + 'px');
    if (previous===p) return;
    previous=p;
    const out = smooth(p,.05,.27);
    const enter = smooth(p,.16,.34);
    stage.style.setProperty('--cover', 1-out);
    stage.style.setProperty('--lift', (-32*out)+'px');
    const teamOpacity = enter * (1-smooth(p,.72,.80));
    stage.style.setProperty('--team',teamOpacity);
    stage.style.setProperty('--zoom',1+.14*p);
    cover.inert = !motion.matches && out>.96;
    team.inert = !motion.matches && teamOpacity<.1;
    members.forEach((member,i)=>{
      const t = smooth(p,.19+i*.022,.35+i*.022);
      member.style.setProperty('--show',t);
      member.style.setProperty('--rise',((1-t)*24)+'px');
    });
  }
  function schedule(){ if (!queued) { queued=true; requestAnimationFrame(drawOpening); } }
  function setup(){ opening.classList.toggle('animated',!motion.matches); previous=-1; drawOpening(); }
  window.addEventListener('scroll',schedule,{passive:true});
  window.addEventListener('resize',schedule);
  motion.addEventListener('change',setup);
  setup();

  const chapters = Array.from(document.querySelectorAll('.chapter'));
  const chapterMenu = document.querySelector('.chapter-menu');
  const mobileNav = document.createElement('nav');
  mobileNav.className = 'reel-navigation';
  mobileNav.setAttribute('aria-label', 'Навигация по главам');
  mobileNav.append(chapterMenu.cloneNode(true));
  document.querySelector('.book-nav').after(mobileNav);
  const summary = mobileNav.querySelector('summary');
  const menu = mobileNav.querySelector('details');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      summary.focus();
    }
  });

  const paragraphs = chapters.flatMap(chapter =>
    Array.from(chapter.querySelectorAll(':scope > p:not(.eyebrow)')).map((p, i) => {
      p.id = chapter.id + '-p' + (i + 1);
      return p;
    })
  );
  const savedKey = 'aid-replay-reading-v1';
  const resume = document.querySelector('.resume');
  let savedId = '';
  try { savedId = localStorage.getItem(savedKey) || ''; } catch {}
  if (paragraphs.some(p => p.id === savedId)) {
    resume.href = '#' + savedId;
    resume.hidden = false;
  }
  let pending = false;
  let timer;
  function update() {
    pending = false;
    const guide = document.querySelector('.site-header').offsetHeight + mobileNav.offsetHeight + 28;
    const chapter = chapters.findLast(item => item.getBoundingClientRect().top <= guide);
    const label = chapter?.querySelector('.chapter-label')?.textContent || chapter?.querySelector('h2')?.textContent;
    summary.textContent = label ? 'Все главы · ' + label : 'Все главы';
    if (!chapter || chapter.getBoundingClientRect().bottom < guide) return;
    const p = Array.from(chapter.querySelectorAll(':scope > p[id]')).findLast(item => item.getBoundingClientRect().top <= guide);
    if (!p || p.id === savedId) return;
    savedId = p.id;
    try { localStorage.setItem(savedKey, savedId); } catch {}
    resume.href = '#' + savedId;
    resume.hidden = false;
  }
  function queue() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!pending) { pending = true; requestAnimationFrame(update); }
    }, 100);
  }
  window.addEventListener('scroll', queue, {passive:true});
  window.addEventListener('resize', queue);
  document.fonts.ready.then(queue);
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({target}) => {
        target.classList.add('developed');
        observer.unobserve(target);
      });
    }, {threshold: .12});
    document.querySelectorAll('.story-media,.voice,.champion-figure,.archive .clip-card,.archive .photo-card,.grapple-scene').forEach(el => observer.observe(el));
  }
})();


if (['http:', 'https:'].includes(location.protocol)) {
  const highlights = document.querySelector('.highlights');
  const template = highlights.querySelector('template');
  highlights.querySelector('.highlight-cover').replaceWith(template.content.cloneNode(true));
}
