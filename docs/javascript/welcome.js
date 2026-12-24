/* Smooth scroll for anchor links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

/* Dark mode toggle */
const toggle = document.getElementById('theme-toggle');

// Default to dark mode unless light mode was explicitly saved.
toggle.checked = localStorage.getItem('theme') !== 'light';
document.documentElement.classList.toggle('dark-mode', toggle.checked);

toggle.addEventListener('change', () => {
    document.documentElement.classList.toggle('dark-mode', toggle.checked);
    localStorage.setItem('theme', toggle.checked ? 'dark' : 'light');
});

/* Extract username from sessionStorage on welcome page */
const storedUsername = sessionStorage.getItem('username');

if(storedUsername) {
  const welcomeMessage = document.getElementById('welcome-message');
  if(welcomeMessage) {
    welcomeMessage.innerHTML = `You have successfully logged in with username <strong>${storedUsername}</strong>`;
  }
}
