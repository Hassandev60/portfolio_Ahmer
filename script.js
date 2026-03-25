const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

hamburger.addEventListener('click', () => {
    // Toggle menu visibility
    navMenu.classList.toggle('active');
    // Toggle hamburger animation
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked (optional but recommended)
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});