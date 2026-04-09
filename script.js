/**
 * script.js - Divine Capital Flow Replica Logic
 * Handles smooth scrolling, reveal animations, and button interactions.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. SMOOTH SCROLLING FOR BUTTONS
    // This targets every link starting with # (like #about, #services)
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Offset for the fixed header
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. REVEAL ON SCROLL ANIMATION
    // This replicates the way text "drifts" up as you scroll down the page.
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the animation class when the element enters the screen
                entry.target.classList.add('animate-in');
                // Once it has animated, we don't need to watch it anymore
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15 // Trigger when 15% of the element is visible
    });

    // Select all sections and headers to apply the reveal effect
    const animatedElements = document.querySelectorAll('section, h1, h2, .card');
    animatedElements.forEach(el => {
        // Initial state: invisible and slightly lower
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
        revealObserver.observe(el);
    });

    // 3. STICKY HEADER EFFECT
    // Changes header background from transparent to solid white when scrolling
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-sm');
            header.classList.remove('bg-transparent');
        } else {
            header.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-sm');
            header.classList.add('bg-transparent');
        }
    });

    // 4. ADD CUSTOM ANIMATION CLASS TO CSS DYNAMICALLY
    // This ensures the .animate-in class we use above actually works
    const style = document.createElement('style');
    style.innerHTML = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

});

// 5. BUTTON CLICK FEEDBACK (Optional logic for "Connect")
const connectBtn = document.querySelector('button:contains("CONNECT")');
if(connectBtn) {
    connectBtn.addEventListener('click', () => {
        console.log("Connect button clicked - mimicking original site behavior.");
    });
}