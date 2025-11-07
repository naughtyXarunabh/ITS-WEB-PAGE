// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Progress Bar with GSAP
gsap.to("#progress-bar", {
    width: "100%",
    ease: "none",
    scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5
    }
});

// Fast Hero Section Animations
gsap.timeline()
    .from(".nav-container", { y: -100, opacity: 0, duration: 0.6, ease: "power2.out" })
    .from(".landing-date", { y: 50, opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.3")
    .from(".home_button-container", { y: 30, opacity: 0, duration: 0.5, ease: "power2.out" }, "-=0.2");

// Navbar scroll animation
ScrollTrigger.create({
    start: "top -80",
    end: 99999,
    toggleClass: {className: "scrolled", targets: ".nav-container"}
});

// Simplified section animations
gsap.utils.toArray("section").forEach((section, index) => {
    gsap.from(section.querySelectorAll("h3, p"), {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none none"
        }
    });
});

// Fast team member animations
gsap.from(".team-member", {
    scale: 0.9,
    opacity: 0,
    duration: 0.6,
    stagger: 0.1,
    ease: "power2.out",
    scrollTrigger: {
        trigger: "#team",
        start: "top 70%"
    }
});

// Fast counter animation
function animateCounters() {
    document.querySelectorAll('.counter').forEach(counter => {
        const target = parseInt(counter.textContent);
        gsap.from(counter, {
            textContent: 0,
            duration: 1.5,
            ease: "power2.out",
            snap: { textContent: 1 },
            scrollTrigger: {
                trigger: counter,
                start: "top 80%",
                once: true
            }
        });
    });
}

// Fast Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    
    if (navMenu.classList.contains('active')) {
        gsap.to(".nav-menu", { 
            x: "100%", 
            duration: 0.3, 
            ease: "power2.inOut",
            onComplete: () => navMenu.classList.remove('active')
        });
    } else {
        navMenu.classList.add('active');
        gsap.fromTo(".nav-menu", 
            { x: "100%" }, 
            { x: "0%", duration: 0.3, ease: "power2.inOut" }
        );
    }
});

// Fast smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, { 
                duration: 1, 
                scrollTo: { y: target, offsetY: 80 }, 
                ease: "power2.inOut" 
            });
        }
    });
});

// Simple button hover animations
gsap.utils.toArray(".button-discord").forEach(button => {
    button.addEventListener("mouseenter", () => {
        gsap.to(button, { scale: 1.05, duration: 0.2, ease: "power2.out" });
    });
    
    button.addEventListener("mouseleave", () => {
        gsap.to(button, { scale: 1, duration: 0.2, ease: "power2.out" });
    });
});

// Initialize animations when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    animateCounters();
    
    // Video autoplay fix
    const video = document.getElementById('background-video');
    if (video) {
        video.play().catch(e => console.log('Video autoplay failed:', e));
    }
});

// Devfolio button integration
(function() {
    const script = document.createElement('script');
    script.src = 'https://apply.devfolio.co/v2/sdk.js';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
})();
