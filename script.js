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

const projects = Array.isArray(window.CR8IVE_PROJECTS) ? window.CR8IVE_PROJECTS : [];

function getStatusClass(status) {
  return status === 'Published' ? 'status-live' : 'status-dev';
}

const projectListRoot = document.querySelector('[data-project-list]');
if (projectListRoot) {
  if (!projects.length) {
    projectListRoot.innerHTML = '<p class="empty-state">No projects yet. Add one in projects-data.js.</p>';
  } else {
    projectListRoot.innerHTML = projects
      .map((project) => {
        const statusClass = getStatusClass(project.status);
        return `
          <article class="project-card reveal on">
            <div class="project-image-wrap">
              <img src="${project.image}" alt="${project.title}" />
              <span class="status ${statusClass}">${project.status}</span>
            </div>
            <div class="project-card-body">
              <h3>${project.title}</h3>
              <p class="meta">${project.lead}</p>
              <p class="desc">${project.description}</p>
              <div class="project-actions">
                <a class="inline-link" href="./project-detail.html?id=${project.id}">View Details</a>
                <a class="btn btn-play" href="${project.playUrl}" target="_blank" rel="noopener noreferrer">Play It Today</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }
}

const detailRoot = document.querySelector('[data-project-detail]');
if (detailRoot) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || (projects[0] && projects[0].id);
  const fallback = projects[0] || null;
  const project = projects.find((item) => item.id === id) || fallback;

  if (!project) {
    detailRoot.innerHTML = '<p class="empty-state">No project data found. Add entries in projects-data.js.</p>';
  }

  if (project) {
    const imageEl = detailRoot.querySelector('[data-project-image]');
    const statusEl = detailRoot.querySelector('[data-project-status]');
    const titleEl = detailRoot.querySelector('[data-project-title]');
    const leadEl = detailRoot.querySelector('[data-project-lead]');
    const dateEl = detailRoot.querySelector('[data-project-date]');
    const descEl = detailRoot.querySelector('[data-project-description]');
    const playEl = detailRoot.querySelector('[data-project-play]');

    if (imageEl) {
      imageEl.src = project.image;
      imageEl.alt = project.title;
    }

    if (statusEl) {
      statusEl.textContent = project.status;
      statusEl.classList.remove('status-live', 'status-dev');
      statusEl.classList.add(getStatusClass(project.status));
    }

    if (titleEl) titleEl.textContent = project.title;
    if (leadEl) leadEl.textContent = project.lead;
    if (dateEl) dateEl.textContent = project.startDate;
    if (descEl) descEl.textContent = project.description;
    if (playEl) playEl.href = project.playUrl;
  }
}
