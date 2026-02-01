document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================
       1. Mobile Navigation Toggle
       ========================================================== */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================
       2. Dark/Light Mode Theme Toggle
       ========================================================== */
    const themeToggle = document.querySelector('#theme-toggle');
    const body = document.body;
    const themeIcon = themeToggle.querySelector('.icon');

    // Check localStorage for saved theme
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
        themeIcon.textContent = '☀️'; // Switch icon to sun
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            themeIcon.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            themeIcon.textContent = '🌙';
        }
    });

    /* ==========================================================
       3. Project Filtering
       ========================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category').includes(filterValue)) {
                    card.style.display = 'flex';
                    // Optional: Add a small fade-in animation handled via CSS keyframes if desired
                    // For now, simple display toggle works best for accessibility/simplicity
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* ==========================================================
       4. Scroll Animations (Fade In)
       ========================================================== */
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-section');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const hiddenSections = document.querySelectorAll('.hidden-section');
    hiddenSections.forEach(section => observer.observe(section));

    /* ==========================================================
       5. Smooth Scrolling for Anchor Links (Backup)
       ========================================================== */
    // Note: 'scroll-behavior: smooth' in CSS handles this natively for most modern browsers.
    // We can add a JS fallback if needed, but keeping it simple as requested.
    
    // Simple hover effect boost for cards
    const cards = document.querySelectorAll('.about-card, .project-card, .skill-item');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '1';
        });
        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '0';
        });
    });

});
