/**
 * Norry's Digital Room - JavaScript
 * Handles all interactivity, animations, and effects
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all functions
    initIntro();
    initSound();
    initScrollProgress();
    initNavigation();
    initParticles();
    initFadeInSections();
    init3DTilt();
    initSmoothScroll();
    initEnterButton();
    initHeroStatus();
    initEasterEgg();
});

/**
 * Intro Animation
 * Handles the cinematic intro sequence
 */
function initIntro() {
    const introOverlay = document.getElementById('introOverlay');
    const mainNav = document.getElementById('mainNav');
    
    // Wait for intro animation to complete (3 seconds)
    setTimeout(() => {
        // Fade out intro
        introOverlay.classList.add('hidden');
        
        // Show navigation
        setTimeout(() => {
            mainNav.classList.add('visible');
        }, 500);
    }, 3500);
}

/**
 * Sound Toggle
 * Manages ambient sound playback
 */
function initSound() {
    const soundToggle = document.getElementById('soundToggle');
    const ambientSound = document.getElementById('ambientSound');
    
    // Set initial volume (15-20%)
    ambientSound.volume = 0.15;
    
    let isMuted = true;
    soundToggle.classList.add('muted');
    
    soundToggle.addEventListener('click', () => {
        isMuted = !isMuted;
        
        if (isMuted) {
            soundToggle.classList.add('muted');
            ambientSound.pause();
        } else {
            soundToggle.classList.remove('muted');
            ambientSound.play().catch(e => {
                console.log('Audio autoplay blocked:', e);
            });
        }
    });
}

/**
 * Scroll Progress Bar
 * Updates progress bar at top of page
 */
function initScrollProgress() {
    const scrollProgress = document.getElementById('scrollProgress');
    
    window.addEventListener('scroll', () => {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight;
        const scrollTop = window.scrollY;
        const scrollable = documentHeight - windowHeight;
        const progress = (scrollTop / scrollable) * 100;
        
        scrollProgress.style.width = progress + '%';
    });
}

/**
 * Navigation
 * Shows/hides navigation based on scroll position
 */
function initNavigation() {
    const mainNav = document.getElementById('mainNav');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        
        document.querySelectorAll('section').forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * Particle Effects
 * Creates floating particles in hero section
 */
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 30;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random positioning
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (10 + Math.random() * 10) + 's';
        
        // Random size
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random color (blue or violet)
        if (Math.random() > 0.5) {
            particle.style.background = 'var(--neon-blue)';
            particle.style.boxShadow = '0 0 6px var(--neon-blue)';
        } else {
            particle.style.background = 'var(--neon-violet)';
            particle.style.boxShadow = '0 0 6px var(--neon-violet)';
        }
        
        particlesContainer.appendChild(particle);
    }
}

/**
 * Fade In Sections
 * Animates sections as they come into view
 */
function initFadeInSections() {
    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Add fade-in class to children
                const children = entry.target.querySelectorAll('.hologram-card, .content-card, .about-card, .streaming-grid > *, .community-grid > *');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.classList.add('fade-in');
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        section.classList.add('fade-section');
        observer.observe(section);
    });
}

/**
 * 3D Tilt Effect
 * Adds subtle tilt effect to hologram cards on mouse move
 */
function init3DTilt() {
    const cards = document.querySelectorAll('[data-tilt]');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

/**
 * Smooth Scroll
 * Handles smooth scrolling for navigation links
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Enter Button
 * Handles the hero section enter button
 */
function initEnterButton() {
    const enterBtn = document.getElementById('enterBtn');
    const aboutSection = document.getElementById('about');
    
    if (enterBtn) {
        enterBtn.addEventListener('click', () => {
            const headerOffset = 80;
            const elementPosition = aboutSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        });
    }
}

/**
 * Live Badge Animation
 * Ensures live badge blinks properly
 */
const liveBadge = document.getElementById('liveBadge');
if (liveBadge) {
    // Add offline class if not live (for demonstration)
    liveBadge.classList.add('offline');
}

// Add elegant cursor glow effect
document.addEventListener('mousemove', (e) => {
    const cursorGlow = document.createElement('div');
    cursorGlow.style.cssText = `
        position: fixed;
        width: 100px;
        height: 100px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(0, 240, 255, 0.1) 0%, transparent 70%);
        pointer-events: none;
        z-index: 9998;
        transform: translate(-50%, -50%);
        left: ${e.clientX}px;
        top: ${e.clientY}px;
        transition: opacity 0.3s ease;
    `;
    
    // Remove previous cursor glow
    const existingGlow = document.querySelector('.cursor-glow');
    if (existingGlow) {
        existingGlow.remove();
    }
    
    cursorGlow.classList.add('cursor-glow');
    document.body.appendChild(cursorGlow);
    
    // Fade out glow
    setTimeout(() => {
        cursorGlow.style.opacity = '0';
    }, 100);
});

// Add reveal animations for elements on scroll
window.addEventListener('scroll', () => {
    const reveals = document.querySelectorAll('.hologram-card, .section-title');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (elementTop < windowHeight - revealPoint) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize reveal styles
document.querySelectorAll('.hologram-card, .section-title').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

/**
 * Hero Status
 * Shows random status messages in the hero section
 */
function initHeroStatus() {
    const statusElement = document.getElementById('heroStatus');
    const statuses = [
        "Currently streaming...",
        "Building something cool...",
        "Creating digital magic...",
        "Exploring new worlds...",
        "Gaming & chilling...",
        "Welcome, traveler! 🚀",
        "Let's have fun together! 🎮",
        "Connected to the digital realm..."
    ];

    if (statusElement) {
        // Set random status after intro completes
        setTimeout(() => {
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            statusElement.textContent = randomStatus;
            statusElement.classList.add('visible');
        }, 4000);

        // Change status every 8 seconds
        setInterval(() => {
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            statusElement.classList.remove('visible');
            setTimeout(() => {
                statusElement.textContent = randomStatus;
                statusElement.classList.add('visible');
            }, 500);
        }, 8000);
    }
}

/**
 * Easter Egg - Intro N Click
 * Click the intro 'N' multiple times for a special animation
 */
function initEasterEgg() {
    const introN = document.querySelector('.intro-glitch-n');
    let clickCount = 0;
    const secretMessages = [
        "Nice click! 🎯",
        "You found me! ✨",
        "Secret unlocked! 🔓",
        "Nice eyes! 👀",
        "Curious one, aren't you? 🔍"
    ];

    if (introN) {
        introN.style.cursor = 'pointer';
        introN.addEventListener('click', () => {
            clickCount++;
            
            if (clickCount >= 3) {
                // Special animation after 3 clicks
                introN.style.animation = 'none';
                introN.style.transform = 'scale(1.2)';
                introN.style.textShadow = '0 0 30px #00f0ff, 0 0 60px #8a2eff';
                
                // Show secret message
                const message = secretMessages[Math.floor(Math.random() * secretMessages.length)];
                const introText = document.querySelector('.intro-text');
                if (introText) {
                    introText.textContent = message;
                    introText.style.color = '#00f0ff';
                }
                
                // Reset after 2 seconds
                setTimeout(() => {
                    introN.style.animation = 'introGlitch 2s ease-in-out infinite';
                    introN.style.transform = 'scale(1)';
                    introN.style.textShadow = '';
                    clickCount = 0;
                    setTimeout(() => {
                        if (introText) {
                            introText.textContent = "Connecting to Norry's Room...";
                            introText.style.color = '';
                        }
                    }, 1000);
                }, 2000);
            }
        });
    }
}

/**
 * Particle Burst Effect
 * Creates particle burst when clicking ENTER button
 */
function createParticleBurst(x, y) {
    const colors = ['#00f0ff', '#8a2eff', '#ffffff'];
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            left: ${x}px;
            top: ${y}px;
            box-shadow: 0 0 10px currentColor;
        `;

        document.body.appendChild(particle);

        const angle = (Math.PI * 2 * i) / particleCount;
        const velocity = 100 + Math.random() * 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        let posX = x;
        let posY = y;
        let opacity = 1;

        const animate = () => {
            posX += vx * 0.02;
            posY += vy * 0.02;
            opacity -= 0.02;

            particle.style.left = posX + 'px';
            particle.style.top = posY + 'px';
            particle.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };

        setTimeout(() => {
            requestAnimationFrame(animate);
        }, 10);
    }
}

/**
 * Enhanced Enter Button
 * Handles the hero section enter button with particle burst
 */
const enterBtn = document.getElementById('enterBtn');
if (enterBtn) {
    const originalInitEnterButton = initEnterButton;
    enterBtn.addEventListener('click', (e) => {
        // Get button position for particle burst
        const rect = enterBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // Create particle burst
        createParticleBurst(x, y);
        
        // Add pulse glow effect
        enterBtn.style.boxShadow = '0 0 30px #00f0ff, 0 0 60px #8a2eff';
        setTimeout(() => {
            enterBtn.style.boxShadow = '';
        }, 500);
    });
}
