// Theme auto-detect and toggle logic

function setTheme(mode, save = true) {
  const body = document.body;
  const icon = document.getElementById('themeIcon');
  if (mode === 'light') {
    body.classList.add('light-mode');
    if (icon) icon.className = 'fas fa-sun';
  } else {
    body.classList.remove('light-mode');
    if (icon) icon.className = 'fas fa-moon';
  }
  if (save) localStorage.setItem('theme', mode);
}

function getTimeBasedTheme() {
  const hour = new Date().getHours();
  return (hour >= 6 && hour < 18) ? 'light' : 'dark';
}

function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    setTheme(saved, false);
  } else {
    setTheme(getTimeBasedTheme(), false);
  }
}

document.addEventListener('DOMContentLoaded', function() {
  initTheme();
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', function() {
      const isLight = document.body.classList.contains('light-mode');
      setTheme(isLight ? 'dark' : 'light');
    });
  }
});
