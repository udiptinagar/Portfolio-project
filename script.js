/* ===================================================================
   SCRIPT.JS - Fixed & Defensive Version for Portfolio Website
   =================================================================== */

/* ===================================================================
   DATA: PROJECTS (unchanged)
   =================================================================== */
const PROJECTS = [
  {
    title: 'E-Commerce Platform',
    shortDesc: 'Full-featured online shopping platform with cart and checkout',
    longDesc: 'A comprehensive e-commerce solution built with modern web technologies. Features include product browsing, advanced filtering, shopping cart management, secure checkout process, user authentication, order tracking, and an admin dashboard for inventory management. Implemented responsive design for seamless experience across all devices.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    image: createProjectPlaceholder('#3b82f6', '01'),
    github: 'https://github.com/yourusername/ecommerce',
    demo: 'https://demo.example.com'
  },
  {
    title: 'Task Management App',
    shortDesc: 'Collaborative task manager with real-time updates',
    longDesc: 'A powerful task management application designed for teams. Features real-time collaboration, drag-and-drop task organization, project boards, deadline tracking, team member assignments, and progress visualization. Built with WebSocket technology for instant updates across all connected users.',
    tech: ['Vue.js', 'Express', 'Socket.io', 'PostgreSQL'],
    image: createProjectPlaceholder('#10b981', '02'),
    github: 'https://github.com/yourusername/taskmanager',
    demo: 'https://demo.example.com'
  },
  {
    title: 'Weather Dashboard',
    shortDesc: 'Real-time weather forecasts with beautiful visualizations',
    longDesc: 'An elegant weather application that provides detailed weather information and forecasts. Features include current conditions, 7-day forecasts, hourly predictions, interactive maps, severe weather alerts, and location-based recommendations. Integrates with multiple weather APIs for accurate and comprehensive data.',
    tech: ['JavaScript', 'Chart.js', 'Weather API', 'Tailwind'],
    image: createProjectPlaceholder('#f59e0b', '03'),
    github: 'https://github.com/yourusername/weather',
    demo: 'https://demo.example.com'
  }
];

/* ===================================================================
   DATA: SKILLS
   =================================================================== */
const SKILLS = [
  { name: 'HTML & CSS', level: 95 },
  { name: 'JavaScript', level: 90 },
  { name: 'React', level: 85 },
  { name: 'Node.js', level: 80 },
  { name: 'TypeScript', level: 75 },
  { name: 'Python', level: 70 },
  { name: 'SQL', level: 75 },
  { name: 'Git', level: 85 }
];

/* ===================================================================
   HELPERS
   =================================================================== */
function createProjectPlaceholder(color, number) {
  return `data:image/svg+xml,${encodeURIComponent(`
    <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
      <rect width="400" height="300" fill="${color}"/>
      <text x="50%" y="50%" font-size="80" fill="white" text-anchor="middle" dy=".3em" font-family="Arial, sans-serif" font-weight="bold">${number}</text>
    </svg>
  `)}`;
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/* ===================================================================
   THEME MANAGEMENT
   =================================================================== */
function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  if (!themeToggle) {
    // If theme toggle missing, do nothing but continue.
    console.warn('themeToggle not found — skipping theme initialization');
    return;
  }

  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    // Update aria-pressed or visual state if needed
    themeToggle.setAttribute('aria-pressed', String(newTheme === 'dark'));
  });
}

/* ===================================================================
   NAVIGATION
   =================================================================== */
function initNavigation() {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!header) {
    console.warn('header element missing — some navigation features may be disabled.');
  }

  // safe scroll handler
  window.addEventListener('scroll', debounce(() => {
    if (!header) return;
    if (window.scrollY > 50) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }, 10));

  // mobile menu toggle (guarded)
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', isExpanded ? 'false' : 'true');
      navMenu.classList.toggle('active');
    });
  } else {
    if (!navToggle) console.warn('navToggle not found');
    if (!navMenu) console.warn('navMenu not found');
  }

  // smooth scrolling + close mobile menu
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#')) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          const headerHeight = header ? header.offsetHeight : 0;
          const targetPosition = targetSection.offsetTop - headerHeight;
          window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
        if (navMenu) {
          navMenu.classList.remove('active');
          if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // click outside to close mobile menu
  document.addEventListener('click', (e) => {
    if (!navMenu || !navToggle) return;
    const isClickInsideNav = navMenu.contains(e.target) || navToggle.contains(e.target);
    if (!isClickInsideNav && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // active-section highlight with IntersectionObserver
  const sections = document.querySelectorAll('.section');
  if (sections.length && navLinks.length) {
    const observerOptions = { root: null, rootMargin: '-50% 0px -50% 0px', threshold: 0 };
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${id}`) link.classList.add('active');
          });
        }
      });
    }, observerOptions);
    sections.forEach(section => sectionObserver.observe(section));
  }
}

/* ===================================================================
   REVEAL ANIMATIONS
   =================================================================== */
function initRevealAnimations() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));
}

/* ===================================================================
   SKILLS SECTION
   =================================================================== */
function renderSkills() {
  const skillsGrid = document.getElementById('skillsGrid');
  if (!skillsGrid) {
    console.warn('skillsGrid element not found. Make sure <div id="skillsGrid"> exists.');
    return;
  }
  skillsGrid.innerHTML = ''; // clear existing

  SKILLS.forEach(skill => {
    const skillItem = document.createElement('div');
    skillItem.className = 'skill-item reveal';

    skillItem.innerHTML = `
      <div class="skill-header">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-level">${skill.level}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-progress" style="--skill-width: ${skill.level}%"></div>
      </div>
    `;
    skillsGrid.appendChild(skillItem);
  });

  // animate when in view
  const skillObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('.skill-item').forEach(item => skillObserver.observe(item));
}

/* ===================================================================
   PROJECTS SECTION
   =================================================================== */
function renderProjects() {
  const projectsGrid = document.getElementById('projectsGrid');
  if (!projectsGrid) {
    console.warn('projectsGrid element not found. Make sure <div id="projectsGrid"> exists.');
    return;
  }
  projectsGrid.innerHTML = '';

  PROJECTS.forEach((project, index) => {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card reveal';
    projectCard.setAttribute('role', 'button');
    projectCard.setAttribute('tabindex', '0');
    projectCard.setAttribute('data-project-index', index);

    projectCard.innerHTML = `
      <div class="project-image">
        <img src="${project.image}" alt="${project.title}" width="400" height="200">
      </div>
      <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.shortDesc}</p>
        <div class="project-tech">
          ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
      </div>
    `;

    projectCard.addEventListener('click', () => openProjectModal(index));
    projectCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectModal(index);
      }
    });

    projectsGrid.appendChild(projectCard);
  });
}

/* ===================================================================
   MODAL (robust focus trap + safe handlers)
   =================================================================== */
let lastFocusedElement = null;
let modalKeydownHandler = null; // store handler to remove later

function openProjectModal(index) {
  const project = PROJECTS[index];
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalBody');
  if (!modal || !modalBody) {
    console.warn('Modal elements missing (projectModal/modalBody)');
    return;
  }

  lastFocusedElement = document.activeElement;

  modalBody.innerHTML = `
    <div class="modal-header">
      <h2 id="modalTitle">${project.title}</h2>
      <div class="modal-tech">
        ${project.tech.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
      </div>
    </div>
    <p class="modal-description">${project.longDesc}</p>
    <div class="modal-links">
      <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="modal-link">View Code</a>
      <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="modal-link">Live Demo</a>
    </div>
  `;

  modal.removeAttribute('hidden');

  // focus first focusable inside modal (close button)
  const modalClose = document.getElementById('modalClose');
  if (modalClose) modalClose.focus();

  // attach single keydown handler for trap + esc
  modalKeydownHandler = function(e) {
    // ESC closes
    if (e.key === 'Escape') {
      closeProjectModal();
      return;
    }
    // Trap tab focus
    if (e.key === 'Tab') {
      const focusable = modal.querySelectorAll('a, button, input, textarea, [tabindex]:not([tabindex="-1"])');
      if (focusable.length === 0) {
        e.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  };

  document.addEventListener('keydown', modalKeydownHandler);
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;
  modal.setAttribute('hidden', '');

  // remove modal keydown handler if attached
  if (modalKeydownHandler) {
    document.removeEventListener('keydown', modalKeydownHandler);
    modalKeydownHandler = null;
  }

  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function initModal() {
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');

  if (!modal) {
    console.warn('Modal container (projectModal) not found.');
    return;
  }

  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalOverlay) modalOverlay.addEventListener('click', closeProjectModal);

  // Extra safety: close on Escape handled inside modalKeydownHandler during open
}

/* ===================================================================
   CONTACT FORM
   =================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) {
    console.warn('contactForm not found - skipping contact initialization');
    return;
  }

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const messageInput = document.getElementById('message');
  const successMessage = document.getElementById('successMessage');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');

  function validateName() {
    if (!nameInput) return true;
    const value = nameInput.value.trim();
    if (value === '') {
      nameInput.classList.add('error');
      if (nameError) { nameError.textContent = 'Please enter your name'; nameError.classList.add('visible'); }
      return false;
    }
    nameInput.classList.remove('error');
    if (nameError) nameError.classList.remove('visible');
    return true;
  }

  function validateEmail() {
    if (!emailInput) return true;
    const value = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (value === '') {
      emailInput.classList.add('error');
      if (emailError) { emailError.textContent = 'Please enter your email'; emailError.classList.add('visible'); }
      return false;
    } else if (!emailPattern.test(value)) {
      emailInput.classList.add('error');
      if (emailError) { emailError.textContent = 'Please enter a valid email address'; emailError.classList.add('visible'); }
      return false;
    }
    emailInput.classList.remove('error');
    if (emailError) emailError.classList.remove('visible');
    return true;
  }

  function validateMessage() {
    if (!messageInput) return true;
    const value = messageInput.value.trim();
    if (value === '') {
      messageInput.classList.add('error');
      if (messageError) { messageError.textContent = 'Please enter a message'; messageError.classList.add('visible'); }
      return false;
    } else if (value.length < 10) {
      messageInput.classList.add('error');
      if (messageError) { messageError.textContent = 'Message must be at least 10 characters'; messageError.classList.add('visible'); }
      return false;
    }
    messageInput.classList.remove('error');
    if (messageError) messageError.classList.remove('visible');
    return true;
  }

  if (nameInput) nameInput.addEventListener('blur', validateName);
  if (emailInput) emailInput.addEventListener('blur', validateEmail);
  if (messageInput) messageInput.addEventListener('blur', validateMessage);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (isNameValid && isEmailValid && isMessageValid) {
      form.style.display = 'none';
      if (successMessage) successMessage.removeAttribute('hidden');

      const mailtoLink = successMessage ? successMessage.querySelector('.mailto-fallback a') : null;
      const subject = encodeURIComponent('Portfolio Contact from ' + (nameInput ? nameInput.value : ''));
      const body = encodeURIComponent(messageInput ? messageInput.value : '');
      if (mailtoLink) mailtoLink.href = `mailto:your.email@example.com?subject=${subject}&body=${body}`;
    } else {
      if (!isNameValid && nameInput) nameInput.focus();
      else if (!isEmailValid && emailInput) emailInput.focus();
      else if (!isMessageValid && messageInput) messageInput.focus();
    }
  });
}

/* ===================================================================
   INITIALIZATION
   =================================================================== */
function init() {
  initTheme();
  initNavigation();
  initRevealAnimations();
  renderSkills();
  renderProjects();
  initModal();
  initContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
