document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // --- SMOOTH SCROLLING ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // --- SCROLL-TRIGGERED FADE-UP ANIMATIONS ---
    const animatedElements = document.querySelectorAll('section > *, .problem-grid > *, .how-it-works-timeline > *, .team-grid > *');
    animatedElements.forEach(el => {
        gsap.fromTo(el, 
            { opacity: 0, y: 50 }, 
            {
                opacity: 1, 
                y: 0,
                duration: 0.6,
                ease: 'ease-in-out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    toggleActions: 'play none none none'
                }
            }
        );
    });

    // --- STATS COUNTER ANIMATION ---
    const counters = document.querySelectorAll('.stat-number[data-target]');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const obj = { val: 0 };

        gsap.to(obj, {
            val: target,
            duration: 2.5,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: counter,
                start: 'top 85%'
            },
            onUpdate: () => {
                // Handle decimal vs integer counting
                if (target % 1 !== 0) {
                    counter.innerText = obj.val.toFixed(1);
                } else {
                    counter.innerText = Math.round(obj.val);
                }
            }
        });
    });

    // --- WAITLIST FORM SUBMISSION ---
    const waitlistForm = document.getElementById('waitlist-form');
    const confirmationMessage = document.getElementById('confirmation-message');
    
    waitlistForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Hide the form
        waitlistForm.style.display = 'none';
        // Show the confirmation message with a fade-in
        gsap.fromTo(confirmationMessage, {opacity: 0}, {opacity: 1, duration: 0.5, display: 'block'});
    });

    // --- MOBILE HAMBURGER MENU ---
    const hamburger = document.getElementById('hamburger-menu');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});
