document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const header = document.querySelector('.main-header');

    // --- Mobile Navigation Toggle ---
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        header.classList.toggle('nav-open');
    });

    // --- Smooth Scrolling for Nav Links ---
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Close mobile menu on link click
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                header.classList.remove('nav-open');
            }

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- Scroll-to-Top Button ---
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) { // Show button after scrolling 300px
            scrollToTopBtn.style.display = 'block';
        } else {
            scrollToTopBtn.style.display = 'none';
        }
    });
});

// Initialize the AOS (Animate on Scroll) library
AOS.init({
    duration: 700, // animation duration in milliseconds
    once: true,     // whether animation should happen only once - while scrolling down
    offset: 150,    // offset (in px) from the original trigger point
});