import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

/**
 * Initialize all animations and smooth scrolling
 */
export function initAnimations() {
    // 1. Initialize Smooth Scroll (Lenis)
    const lenis = initSmoothScroll();

    // 2. Initialize Section & Component Animations
    animateHero();
    animateAbout();
    animateHowStart();
    animateNumbers();
    animateServices();
    animateCTAAdvisor();
    animateFinalCTA();
    animateContact();

    // 3. Optional: Refresh ScrollTrigger on Lenis scroll if needed
    // (Usually not needed with modern Lenis + GSAP, but good for robustness)
    lenis.on('scroll', ScrollTrigger.update);
}

/**
 * Setup Lenis Smooth Scroll
 */
function initSmoothScroll() {
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // standard easing
        direction: 'vertical',
        gestureDirection: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return lenis;
}

/**
 * Hero Section Animation
 */
function animateHero() {
    const tl = gsap.timeline({
        defaults: { duration: 1, ease: 'power3.out' }
    });

    tl.from('.Hero .title h1', {
        y: 60,
        opacity: 0,
        delay: 0.2
    })
        .from('.Hero .title p', {
            y: 30,
            opacity: 0
        }, '-=0.7')
        .from('.Hero .button_container button', {
            y: 20,
            opacity: 0,
            stagger: 0.2
        }, '-=0.5');
}

/**
 * About Section (Bento Grid)
 */
function animateAbout() {
    // Reveal Title
    gsap.from('.about_title', {
        scrollTrigger: {
            trigger: '.about_title',
            start: 'top 85%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out'
    });

    // Reveal Cards
    gsap.from('.bento_container .card', {
        scrollTrigger: {
            trigger: '.bento_container',
            start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        scale: 0.95,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out'
    });
}

/**
 * How to Start Section
 */
function animateHowStart() {
    gsap.from('.how_start_title', {
        scrollTrigger: {
            trigger: '.how_start_title',
            start: 'top 85%',
        },
        x: -30,
        opacity: 0,
        duration: 1
    });

    gsap.from('.card_how_start', {
        scrollTrigger: {
            trigger: '.container_how_start',
            start: 'top 80%',
        },
        x: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: 'power2.out'
    });
}

/**
 * Numbers Section
 */
function animateNumbers() {
    gsap.from('.number_container .top', {
        scrollTrigger: {
            trigger: '.numbers',
            start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 1
    });

    gsap.from('.number_container .bottom .container', {
        scrollTrigger: {
            trigger: '.number_container .bottom',
            start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: 'power3.out'
    });
}

/**
 * Services Section
 */
function animateServices() {
    gsap.from('.services_header', {
        scrollTrigger: {
            trigger: '.services',
            start: 'top 85%',
        },
        y: 30,
        opacity: 0,
        duration: 1
    });

    gsap.from('.service_card', {
        scrollTrigger: {
            trigger: '.services_slider',
            start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        stagger: 0.01,
        duration: 1,
        ease: 'power3.out'
    });
}

/**
 * CTA Advisor Section
 */
function animateCTAAdvisor() {
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.cta_advisor',
            start: 'top 75%',
        }
    });

    tl.from('.cta_image', {
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
        ease: 'power2.out'
    })
        .from('.cta_content > *', {
            x: 30,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8
        }, '-=0.8');
}

/**
 * Final CTA Section
 */
function animateFinalCTA() {
    gsap.from('.final_cta .cta_wrapper', {
        scrollTrigger: {
            trigger: '.final_cta',
            start: 'top 80%',
        },
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });
}

/**
 * Contact Section
 */
function animateContact() {
    gsap.from('.contact_container', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 1
    });
}
