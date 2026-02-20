const revealItems = document.querySelectorAll('.reveal');

const io = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('on');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => io.observe(item));

const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const joinForm = document.querySelector('.join-form');
if (joinForm) {
  const action = (joinForm.getAttribute('action') || '').trim();
  const isDemo = action === '' || action === '#' || joinForm.dataset.demo === 'true';
  joinForm.addEventListener('submit', (e) => {
    if (!isDemo) return;
    e.preventDefault();
    const button = joinForm.querySelector('button[type="submit"]');
    if (button) {
      button.disabled = true;
      button.textContent = 'Application Sent';
    }
  });
}

const projectData = {
  'timed-course': {
    title: 'Timed Course',
    image: './images/project-timed.svg',
    status: 'Published',
    statusClass: 'status-live',
    lead: 'RoyalsCub',
    date: 'Feb 2026',
    description:
      'Finish the course in 30 seconds with randomly selected maps and race your friends for the fastest clear.'
  },
  'explosives-vs-cars': {
    title: 'Explosives vs Cars',
    image: './images/project-explosive.svg',
    status: 'In Development',
    statusClass: 'status-dev',
    lead: 'RoyalsCub',
    date: 'Mar 2026',
    description:
      'An asymmetrical mode where explosive control and vehicle momentum collide across compact objective arenas.'
  }
};

const detailRoot = document.querySelector('[data-project-detail]');
if (detailRoot) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 'timed-course';
  const project = projectData[id] || projectData['timed-course'];

  const imageEl = detailRoot.querySelector('[data-project-image]');
  const statusEl = detailRoot.querySelector('[data-project-status]');
  const titleEl = detailRoot.querySelector('[data-project-title]');
  const leadEl = detailRoot.querySelector('[data-project-lead]');
  const dateEl = detailRoot.querySelector('[data-project-date]');
  const descEl = detailRoot.querySelector('[data-project-description]');

  if (imageEl) {
    imageEl.src = project.image;
    imageEl.alt = project.title;
  }

  if (statusEl) {
    statusEl.textContent = project.status;
    statusEl.classList.remove('status-live', 'status-dev');
    statusEl.classList.add(project.statusClass);
  }

  if (titleEl) titleEl.textContent = project.title;
  if (leadEl) leadEl.textContent = project.lead;
  if (dateEl) dateEl.textContent = project.date;
  if (descEl) descEl.textContent = project.description;
}
