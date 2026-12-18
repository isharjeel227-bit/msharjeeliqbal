// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.nav-links');
if (toggle && navList) {
  toggle.addEventListener('click', () => {
    const open = navList.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// Highlight the current page in the nav
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach((a) => {
  if (a.getAttribute('href') === currentPage) a.classList.add('active');
});

// Contact form: opens the mail app with the details filled in
document.querySelectorAll('form.form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const subject = encodeURIComponent('Project inquiry: ' + (d.get('service') || 'General'));
    const body = encodeURIComponent(
      'Name: ' + (d.get('name') || '') + '\n' +
      'Email: ' + (d.get('email') || '') + '\n' +
      'Service: ' + (d.get('service') || '') + '\n\n' +
      (d.get('details') || '')
    );
    window.location.href = 'mailto:motionova.production@gmail.com?subject=' + subject + '&body=' + body;
  });
});
