document.addEventListener('DOMContentLoaded', function() {

    // Global selector for all sections
    const sections = document.querySelectorAll('.section');
    // Elements for scroll-triggered animation
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    // Mobile menu toggle button and navigation element
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav');

    /*
    ==================================================
      1. MOBILE MENU TOGGLE
    ==================================================
    */
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    /*
    ==================================================
      2. SMOOTH SCROLLING & ACTIVE MENU HIGHLIGHT
    ==================================================
    */

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu on click
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }

            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                // Scroll to the target section with smooth behavior
                window.scrollTo({
                    top: targetSection.offsetTop - document.querySelector('header').offsetHeight, // Account for fixed header height
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intersection Observer to highlight active link
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50% 0px', // Highlight when the section is about 50% into the viewport
        threshold: 0.1 // Percentage of section visibility to trigger
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Remove active class from all links
                navLinks.forEach(link => link.classList.remove('active'));
                
                // Add active class to the current link
                const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    /*
    ==================================================
      3. SCROLL-TRIGGERED ANIMATIONS
    ==================================================
    */

    const animationObserverOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.2 // Trigger when 20% of the element is visible
    };

    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add 'animated' class to trigger the CSS transition
                entry.target.classList.add('animated');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, animationObserverOptions);

    // Observe all elements that should animate on scroll
    animateElements.forEach(el => {
        animationObserver.observe(el);
    });


    /*
    ==================================================
      4. CONTACT FORM INTERACTIVITY
    ==================================================
    */

    const contactForm = document.querySelector('.contact-form');
    const submitButton = document.querySelector('.btn-submit');
    const successMessage = document.querySelector('.success-message');

    // Add glowing/pulse effect on hover for the submit button (CSS handles the visual part, JS can handle an extra class if needed)
    submitButton.addEventListener('mouseenter', () => {
        // Class not strictly needed but can be used for extra complex JS animations
    });
    
    // Form submission handler (Frontend only, for demonstration)
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent actual form submission

        // In a real application, you would send data to a server here (e.g., using fetch API)

        // Simulate success feedback
        submitButton.disabled = true;
        submitButton.textContent = 'Жіберілді! ✅';
        successMessage.style.opacity = 1;

        // Reset the form and button after a delay
        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.textContent = 'Жіберу';
            successMessage.style.opacity = 0;
            contactForm.reset();
        }, 3000); // Reset after 3 seconds
    });

});