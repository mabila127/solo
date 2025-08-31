// Select elements
const darkModeToggle = document.getElementById('darkModeToggle');
const menuToggle = document.getElementById('menuToggle');
const navbarNav = document.querySelector('.navbar-nav');

// Toggle dark mode on button click
darkModeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  // Swap icon: moon <-> sun
  const icon = darkModeToggle.querySelector('i');
  if (document.body.classList.contains('dark-mode')) {
    icon.classList.remove('bi-moon-fill');
    icon.classList.add('bi-sun-fill');
  } else {
    icon.classList.remove('bi-sun-fill');
    icon.classList.add('bi-moon-fill');
  }
});

// Toggle mobile menu on button click
menuToggle.addEventListener('click', () => {
  navbarNav.classList.toggle('show-menu');
});

/* Optional: Close mobile menu when clicking a nav link */
navbarNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navbarNav.classList.remove('show-menu');
  });
});



document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navbarNav');
  const darkModeToggle = document.getElementById('darkModeToggle');
  const darkModeIcon = darkModeToggle.querySelector('i');

  // Toggle mobile menu
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');

    // Update aria-expanded
    const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!expanded));
  });

  // Initialize dark mode from localStorage
  if (localStorage.getItem('dark-mode') === 'enabled') {
    document.body.classList.add('dark-mode');
    darkModeIcon.className = 'bi bi-sun-fill';
  }

  // Toggle dark mode on click
  darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('dark-mode', 'enabled');
      darkModeIcon.className = 'bi bi-sun-fill';
    } else {
      localStorage.setItem('dark-mode', 'disabled');
      darkModeIcon.className = 'bi bi-moon-fill';
    }
  });

  // Close mobile menu when clicking a nav link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  });
});

    const toggleBtn = document.getElementById('darkModeToggle');
    toggleBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const icon = toggleBtn.querySelector('i');
      if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('bi-moon-fill');
        icon.classList.add('bi-sun-fill');
      } else {
        icon.classList.remove('bi-sun-fill');
        icon.classList.add('bi-moon-fill');
      }
    });
  