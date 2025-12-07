// Register GSAP ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 10, 15, 0.95)';
    } else {
        navbar.style.background = 'rgba(10, 10, 15, 0.8)';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Hero section animations
gsap.from('.hero-badge', {
    opacity: 0,
    y: -30,
    duration: 0.8,
    ease: 'power3.out'
});

gsap.from('.hero-title', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 0.3,
    ease: 'power3.out'
});

gsap.from('.hero-subtitle', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 0.6,
    ease: 'power3.out'
});

gsap.from('.hero-buttons', {
    opacity: 0,
    y: 30,
    duration: 0.8,
    delay: 0.9,
    ease: 'power3.out'
});

gsap.from('.stats', {
    opacity: 0,
    y: 50,
    duration: 1,
    delay: 1.2,
    ease: 'power3.out'
});

// Animate stats numbers
const animateNumbers = () => {
    const stats = document.querySelectorAll('.stat-item h3');
    stats.forEach(stat => {
        const target = parseInt(stat.textContent);
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target + '+';
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current) + '+';
            }
        }, 30);
    });
};

// Trigger number animation when stats section is visible
ScrollTrigger.create({
    trigger: '.stats',
    start: 'top 80%',
    once: true,
    onEnter: animateNumbers
});

// Project cards animation
gsap.from('.project-card', {
    scrollTrigger: {
        trigger: '.projects-grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Project card hover effect with GSAP
document.querySelectorAll('.project-card').forEach(card => {
    const image = card.querySelector('.project-image img, .gradient-orange');
    
    card.addEventListener('mouseenter', () => {
        gsap.to(image, {
            scale: 1.1,
            duration: 0.4,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(image, {
            scale: 1,
            duration: 0.4,
            ease: 'power2.out'
        });
    });
});

// Section header animations
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: 'power3.out'
    });
});

// Capabilities cards animation
gsap.from('.capability-card', {
    scrollTrigger: {
        trigger: '.capabilities-grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 30,
    duration: 0.6,
    stagger: 0.1,
    ease: 'power3.out'
});

// Skills tags animation
gsap.from('.skill-tag', {
    scrollTrigger: {
        trigger: '.skills-tags',
        start: 'top 85%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    scale: 0.8,
    duration: 0.5,
    stagger: 0.05,
    ease: 'back.out(1.7)'
});

// Purpose section animation
gsap.from('.purpose-text', {
    scrollTrigger: {
        trigger: '.purpose-content',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: -50,
    duration: 0.8,
    ease: 'power3.out'
});

gsap.from('.purpose-card', {
    scrollTrigger: {
        trigger: '.purpose-cards',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: 50,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
});

// Services cards animation
gsap.from('.service-card', {
    scrollTrigger: {
        trigger: '.services-grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.2,
    ease: 'power3.out'
});

// Process steps animation
gsap.from('.process-step', {
    scrollTrigger: {
        trigger: '.process-grid',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.15,
    ease: 'power3.out'
});

// Animate process step numbers
document.querySelectorAll('.step-number').forEach(num => {
    ScrollTrigger.create({
        trigger: num,
        start: 'top 85%',
        once: true,
        onEnter: () => {
            gsap.from(num, {
                scale: 0.5,
                opacity: 0,
                duration: 0.6,
                ease: 'back.out(1.7)'
            });
        }
    });
});

// Contact section animation
gsap.from('.contact-text', {
    scrollTrigger: {
        trigger: '.contact-content',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: -40,
    duration: 0.8,
    ease: 'power3.out'
});

gsap.from('.contact-form', {
    scrollTrigger: {
        trigger: '.contact-content',
        start: 'top 80%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    x: 40,
    duration: 0.8,
    ease: 'power3.out'
});

// Form inputs animation on focus
document.querySelectorAll('.contact-form input, .contact-form textarea').forEach(input => {
    input.addEventListener('focus', () => {
        gsap.to(input, {
            borderColor: '#8b5cf6',
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    input.addEventListener('blur', () => {
        if (!input.value) {
            gsap.to(input, {
                borderColor: '#2a2a3a',
                duration: 0.3,
                ease: 'power2.out'
            });
        }
    });
});

// Form submission
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.querySelector('.btn-submit');
    const originalText = btn.textContent;
    
    // Animate button on submit
    gsap.to(btn, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
    });
    
    btn.textContent = 'Sending...';
    
    // Simulate form submission
    setTimeout(() => {
        btn.textContent = 'Message Sent! ✓';
        gsap.from(btn, {
            scale: 1.05,
            duration: 0.3,
            ease: 'back.out(1.7)'
        });
        
        setTimeout(() => {
            btn.textContent = originalText;
            e.target.reset();
        }, 2000);
    }, 1500);
});

// Button hover animations
document.querySelectorAll('.btn-primary, .btn-secondary, .btn-explore, .btn-resume, .btn-submit').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(btn, {
            scale: 1.05,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            scale: 1,
            duration: 0.3,
            ease: 'power2.out'
        });
    });
});

// Parallax effect for hero section
gsap.to('.hero::before', {
    scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: 1
    },
    y: 200,
    opacity: 0.5,
    ease: 'none'
});

// Cursor trail effect (optional - adds a nice touch)
const createCursorTrail = () => {
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Create subtle glow effect that follows cursor
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 400px;
        height: 400px;
        background: radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9999;
        transform: translate(-50%, -50%);
    `;
    document.body.appendChild(cursor);
    
    gsap.to(cursor, {
        duration: 0.5,
        x: () => mouseX,
        y: () => mouseY,
        ease: 'power2.out',
        repeat: -1
    });
};

// Initialize cursor trail on desktop only
if (window.innerWidth > 1024) {
    createCursorTrail();
}

// Footer animation
gsap.from('.footer-content', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 90%',
        toggleActions: 'play none none reverse'
    },
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: 'power3.out'
});

// Add loading animation
window.addEventListener('load', () => {
    gsap.to('body', {
        opacity: 1,
        duration: 0.5,
        ease: 'power2.out'
    });
});

// Set initial body opacity for loading effect
document.body.style.opacity = 0;

console.log('Portfolio website loaded with GSAP animations! 🚀');