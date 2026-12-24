// Optional: smooth scroll if you add anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

const toggle = document.getElementById('theme-toggle');

// Default to dark mode unless light mode was explicitly saved.
toggle.checked = localStorage.getItem('theme') !== 'light';
document.documentElement.classList.toggle('dark-mode', toggle.checked);

toggle.addEventListener('change', () => {
    document.documentElement.classList.toggle('dark-mode', toggle.checked);
    localStorage.setItem('theme', toggle.checked ? 'dark' : 'light');
});