
// Header scroll effect with enhanced animations
window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    const scrolled = window.pageYOffset;

    if (scrolled > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Dropdown animation enhancement
document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
    toggle.addEventListener('click', function () {
        const dropdown = this.nextElementSibling;
        if (dropdown) {
            dropdown.style.animation = 'none';
            dropdown.offsetHeight; // Trigger reflow
            dropdown.style.animation = 'dropdownSlideIn 0.3s ease-out';
        }
    });
});

// Enhanced Mobile menu functionality
document.addEventListener('DOMContentLoaded', function () {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    if (navbarToggler && navbarCollapse) {
        // Mobile menu toggle animation
        navbarToggler.addEventListener('click', function () {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';

            // Toggle icon rotation
            const icon = this.querySelector('i');
            if (icon) {
                if (isExpanded) {
                    icon.style.transform = 'rotate(0deg)';
                } else {
                    icon.style.transform = 'rotate(90deg)';
                }
            }

            // Stagger animation for menu items
            setTimeout(() => {
                const menuItems = document.querySelectorAll('.navbar-nav .nav-item');
                menuItems.forEach((item, index) => {
                    item.style.animationDelay = `${(index + 1) * 0.1}s`;
                    item.style.animation = 'slideInFromLeft 0.3s ease-out forwards';
                });
            }, 100);
        });

        // Close mobile menu when clicking on nav links
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                if (window.innerWidth < 992) {
                    const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                        hide: true
                    });
                }
            });
        });
    }

    // Handle offcanvas menu if it exists
    const offcanvasToggler = document.querySelector('[data-bs-toggle="offcanvas"]');
    if (offcanvasToggler) {
        offcanvasToggler.addEventListener('click', function () {
            setTimeout(() => {
                const menuItems = document.querySelectorAll('.offcanvas-body .nav-item');
                menuItems.forEach((item, index) => {
                    item.style.animationDelay = `${(index + 1) * 0.1}s`;
                    item.style.animation = 'slideInFromLeft 0.3s ease-out forwards';
                });
            }, 100);
        });
    }
});

// Active link indicator
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function () {
        // Remove active class from all links
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        this.classList.add('active');
    });
});

// Enhanced mobile menu close animation
document.querySelector('.btn-close').addEventListener('click', function () {
    const offcanvas = document.querySelector('.offcanvas');
    offcanvas.style.animation = 'slideOutToLeft 0.3s ease-in';
});






// Contact button enhancement
document.addEventListener('DOMContentLoaded', function () {
    const contactBtn = document.querySelector('.home-cyber__cta-btn');

    if (contactBtn) {
        // Add ripple effect on click
        contactBtn.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.height, rect.width);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: rippleEffect 0.6s linear;
                pointer-events: none;
                z-index: 10;
            `;

            this.querySelector('.btn-main').appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });

        // Add hover sound effect (optional)
        contactBtn.addEventListener('mouseenter', function () {
            // You can add a subtle sound effect here if needed
            this.style.animationDuration = '1s';
        });

        contactBtn.addEventListener('mouseleave', function () {
            this.style.animationDuration = '3s';
        });
    }

    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    @keyframes rippleEffect {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);







// Initialize AOS
AOS.init({
    duration: 1200,
    easing: 'ease-in-out-quart',
    once: true,
    offset: 50
});

// Navbar scroll effect
document.addEventListener('DOMContentLoaded', function () {
    // Navbar scroll effect
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.home-cyber__navbar');
        if (navbar) {  // check if navbar exists
            if (window.scrollY > 50) {
                navbar.style.background = 'rgba(0, 0, 0, 0.98)';
                navbar.style.borderBottom = '1px solid rgba(0, 212, 255, 0.3)';
            } else {
                navbar.style.background = 'rgba(0, 0, 0, 0.95)';
                navbar.style.borderBottom = '1px solid rgba(0, 212, 255, 0.1)';
            }
        }
    });

    // Smooth scrolling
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
});





// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.home-cyber__stat-item h4');
    counters.forEach(counter => {
        const target = counter.textContent;
        const isPercent = target.includes('%');
        const isTime = target.includes('/');
        const isPlus = target.includes('+');

        let numericTarget = parseInt(target.replace(/[^\d]/g, ''));

        if (isTime) {
            counter.textContent = target; // Keep time format as is
            return;
        }

        let current = 0;
        const increment = numericTarget / 50;

        const timer = setInterval(() => {
            current += increment;
            if (current >= numericTarget) {
                counter.textContent = numericTarget + (isPercent ? '%' : isPlus ? '+' : '');
                clearInterval(timer);
            } else {
                counter.textContent = Math.floor(current) + (isPercent ? '%' : isPlus ? '+' : '');
            }
        }, 30);
    });
}

// Trigger counter animation when hero section is visible
const heroSection = document.querySelector('.home-cyber__hero');
const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        animateCounters();
        observer.unobserve(heroSection);
    }
});

if (heroSection) {
    observer.observe(heroSection);
}

// Add loading animation
window.addEventListener('load', function () {
    document.body.classList.add('loaded');
});

// Parallax effect for background images
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelectorAll('.home-cyber__bg-image');

    parallax.forEach(element => {
        const speed = 0.5;
        element.style.transform = `translateY(${scrolled * speed}px)`;
    });
});



// Enhanced Service Card Animations=================================================================================
document.addEventListener('DOMContentLoaded', function () {
    // Staggered Animation for Cards
    const serviceCards = document.querySelectorAll('.service-cyber-card');
    const progressFills = document.querySelectorAll('.service-cyber-progress-fill');

    // Set up intersection observer for animations
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;

                setTimeout(() => {
                    entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                }, delay * 1000);

                // Animate progress bars
                const progressBar = entry.target.querySelector('.service-cyber-progress-fill');
                if (progressBar) {
                    const width = progressBar.dataset.width;
                    setTimeout(() => {
                        progressBar.style.setProperty('--progress-width', width);
                        progressBar.style.width = width;
                    }, (delay * 1000) + 500);
                }
            }
        });
    }, observerOptions);

    serviceCards.forEach(card => {
        observer.observe(card);
    });

    // Enhanced hover effects
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            const pulseRings = this.querySelectorAll('.service-cyber-pulse-ring');
            pulseRings.forEach(ring => {
                ring.style.animationDuration = '1s';
            });
        });

        card.addEventListener('mouseleave', function () {
            const pulseRings = this.querySelectorAll('.service-cyber-pulse-ring');
            pulseRings.forEach(ring => {
                ring.style.animationDuration = '2s';
            });
        });
    });
});


//  main testimonial  =\\=\=\\=\=\=\=\=\\=\\=\=\\=\=\=\=\=\=\=\=\\=\=\=\=\=\=\=\=\=\=\=\=\=\=\=\=\\=\=\\=\=\=\\=\=\\=\=

class CyberTestimonialSystem {
    constructor() {
        this.testimonials = [
            {
                id: 1,
                text: "This cybersecurity solution transformed our entire security infrastructure. The AI-powered threat detection caught attacks that our previous system missed completely. It's like having a team of expert security analysts working 24/7.",
                name: "Sarah Chen",
                role: "Chief Information Security Officer",
                company: "TechCorp Industries",
                avatar: "assets/image/pic-2.png",
                rating: 5.0,
                stats: { threats: "99.9%", monitoring: "24/7", breaches: "0" }
            },
            {
                id: 2,
                text: "The quantum-resistant encryption gives us unprecedented security. Our financial data has never been safer, and the performance impact is virtually zero. This solution exceeded all our expectations.",
                name: "Michael Torres",
                role: "Chief Technology Officer",
                company: "SecureBank Holdings",
                avatar: "assets/image/pic-4.png",
                rating: 5.0,
                stats: { threats: "100%", monitoring: "24/7", breaches: "0" }
            },
            {
                id: 3,
                text: "Implementation was seamless and the results were immediate. The autonomous response system prevented three major attacks in our first month. Absolutely incredible technology.",
                name: "Dr. Elena Vasquez",
                role: "Security Director",
                company: "MedTech Innovations",
                avatar: "assets/image/pic-5.png",
                rating: 5.0,
                stats: { threats: "99.8%", monitoring: "24/7", breaches: "0" }
            }
        ];

        this.currentTestimonialIndex = 0;
        this.isAutoPlaying = false;
        this.autoPlayInterval = null;

        this.init();
    }

    init() {
        this.bindEvents();
        this.updateActiveCard();
    }

    updateMainTestimonial(index) {
        const testimonial = this.testimonials[index];
        const featuredCard = document.querySelector('.featured-testimonial');

        // Add loading state
        featuredCard.classList.add('loading');

        setTimeout(() => {
            // Update content
            document.getElementById('mainTestimonialText').textContent = `"${testimonial.text}"`;
            document.getElementById('mainClientName').textContent = testimonial.name;
            document.getElementById('mainClientRole').textContent = testimonial.role;
            document.getElementById('mainCompanyName').textContent = testimonial.company;
            document.getElementById('mainAvatar').src = testimonial.avatar;
            document.getElementById('mainAvatar').alt = testimonial.name;

            // Update stats
            document.getElementById('mainStatThreats').textContent = testimonial.stats.threats;
            document.getElementById('mainStatMonitoring').textContent = testimonial.stats.monitoring;
            document.getElementById('mainStatBreaches').textContent = testimonial.stats.breaches;

            // Remove loading state
            featuredCard.classList.remove('loading');
        }, 300);
    }

    // Navigation functions
    nextTestimonial() {
        this.currentTestimonialIndex = (this.currentTestimonialIndex + 1) % this.testimonials.length;
        this.updateMainTestimonial(this.currentTestimonialIndex);
        this.updateIndicators();
        this.updateActiveCard();
    }

    previousTestimonial() {
        this.currentTestimonialIndex = this.currentTestimonialIndex === 0
            ? this.testimonials.length - 1
            : this.currentTestimonialIndex - 1;
        this.updateMainTestimonial(this.currentTestimonialIndex);
        this.updateIndicators();
        this.updateActiveCard();
    }

    goToTestimonial(index) {
        if (index !== this.currentTestimonialIndex) {
            this.currentTestimonialIndex = index;
            this.updateMainTestimonial(this.currentTestimonialIndex);
            this.updateIndicators();
            this.updateActiveCard();
        }
    }

    // Update indicators
    updateIndicators() {
        document.querySelectorAll('.indicator').forEach((indicator, index) => {
            indicator.classList.toggle('active', index === this.currentTestimonialIndex);
        });
    }

    // Update active side card
    updateActiveCard() {
        document.querySelectorAll('.clickable-card').forEach((card, index) => {
            card.classList.toggle('active', index === this.currentTestimonialIndex);
        });
    }

    // Play/Pause functionality
    toggleAutoPlay() {
        this.isAutoPlaying = !this.isAutoPlaying;
        const button = document.getElementById('playPauseBtn');
        const icon = button.querySelector('i');

        if (this.isAutoPlaying) {
            icon.className = 'fas fa-pause';
            button.classList.remove('paused');
            this.startAutoPlay();
        } else {
            icon.className = 'fas fa-play';
            button.classList.add('paused');
            this.stopAutoPlay();
        }
    }

    startAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }

        this.autoPlayInterval = setInterval(() => {
            if (this.isAutoPlaying) {
                this.nextTestimonial();
            }
        }, 6000);
    }

    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
        }
    }

    // Event binding
    bindEvents() {
        // Side card clicks
        document.querySelectorAll('.clickable-card').forEach((card, index) => {
            card.addEventListener('click', () => {
                this.goToTestimonial(index);
            });
        });

        // Navigation button clicks
        document.getElementById('prevBtn').addEventListener('click', () => {
            this.previousTestimonial();
        });

        document.getElementById('nextBtn').addEventListener('click', () => {
            this.nextTestimonial();
        });

        document.getElementById('playPauseBtn').addEventListener('click', () => {
            this.toggleAutoPlay();
        });

        // Indicator clicks
        document.querySelectorAll('.indicator').forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                this.goToTestimonial(index);
            });
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch (e.key) {
                case 'ArrowLeft':
                    this.previousTestimonial();
                    break;
                case 'ArrowRight':
                    this.nextTestimonial();
                    break;
                case ' ':
                    e.preventDefault();
                    this.toggleAutoPlay();
                    break;
            }
        });
    }
}

// Initialize the system when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new CyberTestimonialSystem();
});


//  main testimonial end end end   =\\=\=\\=\=\=\=\=\\=\\=\=\\=\=\=\=\=\=\=\=\\=\=\=\=\=\=\=\=\=\=\=\=\=\=\=\=\\=\=\\=\=\=\\=\=\\=\=

// Modern Service Detail JavaScript
document.addEventListener('DOMContentLoaded', function () {

    // Counter Animation
    function animateCounters() {
        const counters = document.querySelectorAll('[data-count]');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const increment = target / 100;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = current % 1 === 0 ? current : current.toFixed(1);
            }, 20);
        });
    }

    // Progress Bar Animation
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar[data-width]');
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, 500);
        });
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.querySelector('[data-count]')) {
                    animateCounters();
                }
                if (entry.target.querySelector('.progress-bar[data-width]')) {
                    animateProgressBars();
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    // Observe sections with animations
    const statsSection = document.querySelector('.service-stats');
    const featuresSection = document.querySelector('.feature-card');

    if (statsSection) observer.observe(statsSection);
    if (featuresSection) observer.observe(featuresSection.closest('.row'));

    // Button hover effects
    document.querySelectorAll('.btn-cyber-primary, .btn-cyber-secondary').forEach(btn => {
        btn.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-2px)';
        });

        btn.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });

    // Card hover effects with GSAP if available
    if (typeof gsap !== 'undefined') {
        // Animate cyber dashboard elements
        gsap.to('.radar-sweep', {
            rotation: 360,
            duration: 3,
            repeat: -1,
            ease: "none"
        });

        gsap.to('.blip', {
            scale: 1.5,
            opacity: 1,
            duration: 1,
            repeat: -1,
            yoyo: true,
            stagger: 0.3
        });
    }

    // Smooth scrolling for anchor links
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

    // Initialize progress bars after a delay
    setTimeout(() => {
        animateProgressBars();
    }, 1000);

    // Navbar scroll effect
    window.addEventListener('scroll', function () {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 33, 4, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.backdropFilter = 'none';
        }
    });
});



// =====================================================================Team Detail Section JavaScript
document.addEventListener('DOMContentLoaded', function () {

    // Counter Animation for Stats
    function animateCounters() {
        const counters = document.querySelectorAll('[data-count]');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-count'));
            const increment = target / 100;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = current % 1 === 0 ? current : current.toFixed(1);
            }, 20);
        });
    }

    // Progress Bar Animation for Skills
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-bar[data-width]');
        progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width + '%';
            }, 500);
        });
    }

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.querySelector('[data-count]')) {
                    animateCounters();
                }
                if (entry.target.querySelector('.progress-bar[data-width]')) {
                    animateProgressBars();
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    // Observe sections with animations
    const statsSection = document.querySelector('.team-stats-row');
    const skillsSection = document.querySelector('.skills-card');

    if (statsSection) observer.observe(statsSection);
    if (skillsSection) observer.observe(skillsSection);

    // Profile Image Hover Effects
    const profileImage = document.querySelector('.profile-image');
    if (profileImage) {
        profileImage.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });

        profileImage.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }

    // Social Links Hover Effects
    const socialLinks = document.querySelectorAll('.profile-social-links .social-link');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.2) rotate(10deg)';
        });

        link.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
        });
    });

    // Skill Progress Bars Hover Effects
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            const progressBar = this.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.boxShadow = '0 0 20px var(--accent-primary)';
                progressBar.style.transform = 'scaleY(1.2)';
            }
        });

        item.addEventListener('mouseleave', function () {
            const progressBar = this.querySelector('.progress-bar');
            if (progressBar) {
                progressBar.style.boxShadow = '';
                progressBar.style.transform = 'scaleY(1)';
            }
        });
    });

    // Certification Cards Hover Effects
    const certItems = document.querySelectorAll('.cert-item');
    certItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateX(15px) scale(1.02)';
            const icon = this.querySelector('.cert-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(360deg)';
            }
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateX(0) scale(1)';
            const icon = this.querySelector('.cert-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // Floating Particles Interaction
    const particles = document.querySelectorAll('.floating-particles-bg .particle');
    particles.forEach((particle, index) => {
        particle.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(3)';
            this.style.boxShadow = '0 0 30px var(--accent-primary)';
        });

        particle.addEventListener('mouseleave', function () {
            this.style.transform = '';
            this.style.boxShadow = '';
        });

        // Add random movement
        setInterval(() => {
            const randomX = Math.random() * 10 - 5;
            const randomY = Math.random() * 10 - 5;
            particle.style.transform += ` translate(${randomX}px, ${randomY}px)`;
        }, 3000 + index * 500);
    });

    // Status Indicator Animation
    const statusDot = document.querySelector('.status-dot');
    if (statusDot) {
        setInterval(() => {
            statusDot.style.boxShadow = '0 0 15px var(--success)';
            setTimeout(() => {
                statusDot.style.boxShadow = '';
            }, 500);
        }, 2000);
    }

    // Profile Border Animation Speed Control
    const profileBorder = document.querySelector('.profile-border-animation');
    if (profileBorder) {
        profileBorder.addEventListener('mouseenter', function () {
            this.style.animationDuration = '1s';
        });

        profileBorder.addEventListener('mouseleave', function () {
            this.style.animationDuration = '4s';
        });
    }

    // Initialize progress bars after a delay
    setTimeout(() => {
        animateProgressBars();
    }, 1000);

    // Smooth scrolling for any anchor links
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
});


// ======================================================================Security Blogs Section JavaScript
document.addEventListener('DOMContentLoaded', function () {

    // Blog card hover effects
    const blogCards = document.querySelectorAll('.security-blog-card');
    blogCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.boxShadow = '0 25px 50px rgba(0, 212, 255, 0.3)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '';
        });
    });

    // Featured blog hover effects
    const featuredBlog = document.querySelector('.featured-blog-container');
    if (featuredBlog) {
        featuredBlog.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 30px 60px rgba(0, 212, 255, 0.25)';
        });

        featuredBlog.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '';
        });
    }

    // Blog engagement interactions
    const likeButtons = document.querySelectorAll('.blog-engagement .likes');
    const shareButtons = document.querySelectorAll('.blog-engagement .shares');

    likeButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const icon = this.querySelector('i');
            const count = this.querySelector('span:last-child');

            // Toggle like animation
            icon.style.transform = 'scale(1.5)';
            icon.style.color = '#ff4757';

            // Increment count
            let currentCount = parseInt(count.textContent);
            count.textContent = currentCount + 1;

            // Reset animation
            setTimeout(() => {
                icon.style.transform = 'scale(1)';
                icon.style.color = '';
            }, 300);
        });
    });

    shareButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const icon = this.querySelector('i');

            // Share animation
            icon.style.transform = 'scale(1.3) rotate(360deg)';

            // Show share notification
            const notification = document.createElement('div');
            notification.textContent = 'Link copied to clipboard!';
            notification.style.cssText = `
                        position: fixed;
                        top: 20px;
                        right: 20px;
                        background: var(--accent-primary);
                        color: var(--bg-primary);
                        padding: 10px 20px;
                        border-radius: 25px;
                        font-weight: bold;
                        z-index: 9999;
                        animation: slideIn 0.3s ease;
                    `;

            document.body.appendChild(notification);

            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.remove();
                icon.style.transform = 'scale(1) rotate(0deg)';
            }, 3000);
        });
    });

    // Load more button functionality
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function () {
            const btnText = this.querySelector('.btn-text');
            const btnIcon = this.querySelector('.btn-icon i');

            // Loading state
            btnText.textContent = 'Loading...';
            btnIcon.className = 'fas fa-spinner fa-spin';
            this.style.transform = 'scale(0.95)';

            // Simulate loading
            setTimeout(() => {
                btnText.textContent = 'Load More Articles';
                btnIcon.className = 'fas fa-plus';
                this.style.transform = 'scale(1)';

                // Add success feedback
                btnText.textContent = 'More Articles Loaded!';
                btnIcon.className = 'fas fa-check';

                setTimeout(() => {
                    btnText.textContent = 'Load More Articles';
                    btnIcon.className = 'fas fa-plus';
                }, 2000);
            }, 2000);
        });
    }

    // Blog image hover effects
    const blogImages = document.querySelectorAll('.blog-image-container');
    blogImages.forEach(container => {
        container.addEventListener('mouseenter', function () {
            const image = this.querySelector('.blog-image');
            const badge = this.querySelector('.blog-category-badge');

            if (image) image.style.transform = 'scale(1.15) rotate(2deg)';
            if (badge) badge.style.transform = 'translateY(-10px) scale(1.1)';
        });

        container.addEventListener('mouseleave', function () {
            const image = this.querySelector('.blog-image');
            const badge = this.querySelector('.blog-category-badge');

            if (image) image.style.transform = 'scale(1) rotate(0deg)';
            if (badge) badge.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Floating particles interaction
    const particles = document.querySelectorAll('.floating-particles-bg .particle');
    particles.forEach((particle, index) => {
        particle.addEventListener('mouseenter', function () {
            this.style.transform = 'scale(4)';
            this.style.boxShadow = '0 0 30px var(--accent-primary)';
            this.style.zIndex = '10';
        });

        particle.addEventListener('mouseleave', function () {
            this.style.transform = '';
            this.style.boxShadow = '';
            this.style.zIndex = '';
        });

        // Add random movement
        setInterval(() => {
            const randomX = Math.random() * 20 - 10;
            const randomY = Math.random() * 20 - 10;
            particle.style.transform += ` translate(${randomX}px, ${randomY}px)`;
        }, 4000 + index * 1000);
    });

    // Read more button animations
    const readMoreButtons = document.querySelectorAll('.blog-read-more');
    readMoreButtons.forEach(button => {
        button.addEventListener('mouseenter', function () {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'translateX(8px) scale(1.2)';
            }
        });

        button.addEventListener('mouseleave', function () {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'translateX(0) scale(1)';
            }
        });
    });

    // Featured blog button particle effects
    const featuredBtn = document.querySelector('.featured-blog-btn');
    if (featuredBtn) {
        featuredBtn.addEventListener('mouseenter', function () {
            const particles = this.querySelectorAll('.btn-particles .particle');
            particles.forEach((particle, index) => {
                setTimeout(() => {
                    particle.style.animation = 'btn-particle-float 0.8s ease-out';
                }, index * 100);
            });
        });
    }

    // Smooth scrolling for blog navigation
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

    // Blog card glow effect on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';

                // Add glow effect
                const glow = entry.target.querySelector('.blog-card-glow');
                if (glow) {
                    setTimeout(() => {
                        glow.style.opacity = '1';
                    }, 500);
                }
            }
        });
    }, observerOptions);

    // Observe blog cards
    blogCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});


// // ======================================================================contact Section JavaScript
        document.addEventListener('DOMContentLoaded', function() {

            // Contact form handling
            const contactForm = document.getElementById('contactForm');
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();

                    const submitBtn = this.querySelector('.contact-submit-btn');
                    const btnText = submitBtn.querySelector('.btn-text');
                    const btnIcon = submitBtn.querySelector('.btn-icon i');

                    // Validate required fields
                    const requiredFields = this.querySelectorAll('[required]');
                    let isValid = true;

                    requiredFields.forEach(field => {
                        if (!field.value.trim()) {
                            field.style.borderColor = 'var(--danger)';
                            field.focus();
                            isValid = false;
                            return;
                        } else {
                            field.style.borderColor = 'var(--accent-primary)';
                        }
                    });

                    if (!isValid) return;

                    // Submit animation
                    submitBtn.style.transform = 'scale(0.98)';
                    btnText.textContent = 'Sending...';
                    btnIcon.className = 'fas fa-spinner fa-spin';
                    submitBtn.style.background = 'var(--accent-secondary)';

                    // Simulate form submission
                    setTimeout(() => {
                        btnText.textContent = 'Message Sent!';
                        btnIcon.className = 'fas fa-check';
                        submitBtn.style.background = 'var(--success)';
                        submitBtn.style.transform = 'scale(1)';

                        // Show success notification
                        showNotification('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');

                        // Reset form after 3 seconds
                        setTimeout(() => {
                            contactForm.reset();
                            btnText.textContent = 'Send Message';
                            btnIcon.className = 'fas fa-paper-plane';
                            submitBtn.style.background = '';
                        }, 3000);
                    }, 2000);
                });
            }

            // Form input focus effects
            const formInputs = document.querySelectorAll('.form-control');
            formInputs.forEach(input => {
                input.addEventListener('focus', function() {
                    const glow = this.nextElementSibling;
                    if (glow && glow.classList.contains('input-glow')) {
                        glow.style.opacity = '1';
                    }
                    this.style.borderColor = 'var(--accent-primary)';
                    this.style.boxShadow = '0 0 15px rgba(0, 212, 255, 0.3)';
                });

                input.addEventListener('blur', function() {
                    const glow = this.nextElementSibling;
                    if (glow && glow.classList.contains('input-glow')) {
                        glow.style.opacity = '0';
                    }
                    this.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                    this.style.boxShadow = '';
                });

                // Real-time validation
                input.addEventListener('input', function() {
                    if (this.hasAttribute('required') && this.value.trim()) {
                        this.style.borderColor = 'var(--success)';
                    } else if (this.hasAttribute('required')) {
                        this.style.borderColor = 'rgba(0, 212, 255, 0.3)';
                    }
                });
            });

            // Contact item hover effects
            const contactItems = document.querySelectorAll('.contact-item');
            contactItems.forEach(item => {
                item.addEventListener('mouseenter', function() {
                    const icon = this.querySelector('.contact-icon');
                    if (icon) {
                        icon.style.transform = 'scale(1.2) rotate(10deg)';
                        icon.style.boxShadow = '0 5px 15px rgba(0, 212, 255, 0.4)';
                    }
                    this.style.transform = 'translateX(15px)';
                    this.style.background = 'rgba(0, 212, 255, 0.15)';
                });

                item.addEventListener('mouseleave', function() {
                    const icon = this.querySelector('.contact-icon');
                    if (icon) {
                        icon.style.transform = 'scale(1) rotate(0deg)';
                        icon.style.boxShadow = '';
                    }
                    this.style.transform = 'translateX(0)';
                    this.style.background = 'rgba(0, 212, 255, 0.05)';
                });
            });

            // Social links hover effects
            const socialLinks = document.querySelectorAll('.social-link');
            socialLinks.forEach(link => {
                link.addEventListener('mouseenter', function() {
                    const icon = this.querySelector('i');
                    if (icon) {
                        icon.style.transform = 'scale(1.3) rotate(360deg)';
                    }
                    this.style.transform = 'translateX(15px) scale(1.05)';
                });

                link.addEventListener('mouseleave', function() {
                    const icon = this.querySelector('i');
                    if (icon) {
                        icon.style.transform = 'scale(1) rotate(0deg)';
                    }
                    this.style.transform = 'translateX(0) scale(1)';
                });
            });

            // Emergency buttons hover effects
            const emergencyBtns = document.querySelectorAll('.emergency-btn');
            emergencyBtns.forEach(btn => {
                btn.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-5px) scale(1.05)';
                    this.style.boxShadow = '0 10px 25px rgba(239, 83, 80, 0.5)';
                });

                btn.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                    this.style.boxShadow = '';
                });

                btn.addEventListener('click', function(e) {
                    // Click animation
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                });
            });

            // Contact cards hover effects
            const contactCards = document.querySelectorAll('.contact-info-card, .social-media-card, .emergency-contact-card');
            contactCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-8px) scale(1.02)';
                    this.style.boxShadow = 'var(--cyber-glow)';
                    this.style.borderColor = 'var(--cyber-accent)';
                });

                card.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0) scale(1)';
                    this.style.boxShadow = '';
                    this.style.borderColor = '';
                });
            });

            // Floating particles interaction
            const particles = document.querySelectorAll('.floating-particles-bg .particle');
            particles.forEach((particle, index) => {
                particle.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(4)';
                    this.style.boxShadow = '0 0 30px var(--accent-primary)';
                    this.style.zIndex = '10';
                });

                particle.addEventListener('mouseleave', function() {
                    this.style.transform = '';
                    this.style.boxShadow = '';
                    this.style.zIndex = '';
                });

                // Add random movement
                setInterval(() => {
                    const randomX = Math.random() * 20 - 10;
                    const randomY = Math.random() * 20 - 10;
                    particle.style.transform += ` translate(${randomX}px, ${randomY}px)`;
                }, 4000 + index * 1000);
            });

            // Privacy links hover effects
            const privacyLinks = document.querySelectorAll('.privacy-link');
            privacyLinks.forEach(link => {
                link.addEventListener('mouseenter', function() {
                    this.style.textShadow = '0 0 10px var(--accent-primary)';
                    this.style.transform = 'translateX(3px)';
                });

                link.addEventListener('mouseleave', function() {
                    this.style.textShadow = '';
                    this.style.transform = 'translateX(0)';
                });
            });

            // Form container hover effect
            const formContainer = document.querySelector('.contact-form-container');
            if (formContainer) {
                formContainer.addEventListener('mouseenter', function() {
                    this.style.transform = 'translateY(-8px)';
                    this.style.boxShadow = 'var(--cyber-glow)';
                    this.style.borderColor = 'var(--cyber-accent)';
                });

                formContainer.addEventListener('mouseleave', function() {
                    this.style.transform = 'translateY(0)';
                    this.style.boxShadow = '';
                    this.style.borderColor = '';
                });
            }

            // Notification system
            function showNotification(message, type = 'info') {
                const notification = document.createElement('div');
                notification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: ${type === 'success' ? 'var(--success)' : 'var(--accent-primary)'};
                    color: var(--bg-primary);
                    padding: 15px 25px;
                    border-radius: 25px;
                    font-weight: bold;
                    z-index: 9999;
                    animation: slideInRight 0.5s ease;
                    box-shadow: 0 10px 25px rgba(0, 212, 255, 0.3);
                    max-width: 300px;
                `;
                notification.textContent = message;

                document.body.appendChild(notification);

                // Remove notification after 5 seconds
                setTimeout(() => {
                    notification.style.animation = 'slideOutRight 0.5s ease';
                    setTimeout(() => {
                        notification.remove();
                    }, 500);
                }, 5000);
            }

            // Add CSS animations for notifications
            const style = document.createElement('style');
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);

            // Smooth scrolling for anchor links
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
        });

 // ====================================================================== Security Blog Detail Section JavaScript
 
        document.addEventListener('DOMContentLoaded', function () {

            // Animated counter for views
            function animateCounter() {
                const counter = document.querySelector('[data-count]');
                if (counter) {
                    const target = parseInt(counter.getAttribute('data-count'));
                    const increment = target / 100;
                    let current = 0;

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        counter.textContent = Math.floor(current);
                    }, 20);
                }
            }

            // Initialize counter animation
            setTimeout(animateCounter, 1000);

            // Featured image play button interaction
            const playButton = document.querySelector('.play-button');
            const imageContainer = document.querySelector('.image-container');

            if (playButton && imageContainer) {
                imageContainer.addEventListener('click', function () {
                    playButton.style.transform = 'scale(1.3)';
                    playButton.style.background = 'var(--accent-secondary)';

                    // Simulate video play
                    setTimeout(() => {
                        playButton.innerHTML = '<i class="fas fa-pause"></i>';
                        playButton.style.transform = 'scale(1)';
                    }, 300);

                    // Reset after 3 seconds
                    setTimeout(() => {
                        playButton.innerHTML = '<i class="fas fa-play"></i>';
                        playButton.style.background = 'var(--accent-primary)';
                    }, 3000);
                });
            }

            // Social sharing functionality
            const socialButtons = document.querySelectorAll('.social-btn');
            socialButtons.forEach(button => {
                button.addEventListener('click', function () {
                    const platform = this.classList[1]; // facebook, twitter, linkedin, copy-link
                    const icon = this.querySelector('i');
                    const text = this.querySelector('span');

                    // Animation
                    this.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);

                    // Handle different platforms
                    if (platform === 'copy-link') {
                        // Copy to clipboard
                        navigator.clipboard.writeText(window.location.href).then(() => {
                            text.textContent = 'Copied!';
                            icon.className = 'fas fa-check';

                            setTimeout(() => {
                                text.textContent = 'Copy Link';
                                icon.className = 'fas fa-link';
                            }, 2000);
                        });
                    } else {
                        // Show sharing feedback
                        const originalText = text.textContent;
                        text.textContent = 'Shared!';
                        icon.style.transform = 'scale(1.2)';

                        setTimeout(() => {
                            text.textContent = originalText;
                            icon.style.transform = 'scale(1)';
                        }, 2000);
                    }
                });
            });

            // Search form functionality
            const searchForm = document.querySelector('.search-form');
            if (searchForm) {
                searchForm.addEventListener('submit', function (e) {
                    e.preventDefault();

                    const input = this.querySelector('.search-input');
                    const button = this.querySelector('.search-btn');
                    const icon = button.querySelector('i');

                    if (input.value.trim() === '') {
                        input.style.borderColor = 'var(--danger)';
                        input.focus();
                        return;
                    }

                    // Search animation
                    input.style.borderColor = 'var(--success)';
                    icon.className = 'fas fa-spinner fa-spin';
                    button.style.background = 'var(--accent-secondary)';

                    // Simulate search
                    setTimeout(() => {
                        icon.className = 'fas fa-check';
                        button.style.background = 'var(--success)';

                        // Reset after 2 seconds
                        setTimeout(() => {
                            input.value = '';
                            input.style.borderColor = 'var(--accent-primary)';
                            icon.className = 'fas fa-search';
                            button.style.background = 'var(--accent-primary)';
                        }, 2000);
                    }, 1500);
                });
            }

            // Search suggestions functionality
            const suggestionTags = document.querySelectorAll('.suggestion-tag');
            suggestionTags.forEach(tag => {
                tag.addEventListener('click', function () {
                    const searchInput = document.querySelector('.search-input');
                    if (searchInput) {
                        searchInput.value = this.textContent;
                        searchInput.focus();

                        // Animate tag
                        this.style.transform = 'scale(0.9)';
                        setTimeout(() => {
                            this.style.transform = 'scale(1)';
                        }, 150);
                    }
                });
            });

            // Popular tags functionality
            const popularTags = document.querySelectorAll('.popular-tag');
            popularTags.forEach((tag, index) => {
                tag.addEventListener('click', function () {
                    // Click animation
                    this.style.transform = 'scale(0.95)';

                    // Show notification
                    const notification = document.createElement('div');
                    notification.textContent = `Searching for "${this.textContent.trim()}"...`;
                    notification.style.cssText = `
                        position: fixed;
                        top: 20px;
                        right: 20px;
                        background: var(--accent-primary);
                        color: var(--bg-primary);
                        padding: 10px 20px;
                        border-radius: 25px;
                        font-weight: bold;
                        z-index: 9999;
                        animation: slideInRight 0.3s ease;
                    `;

                    document.body.appendChild(notification);

                    // Reset animation and remove notification
                    setTimeout(() => {
                        this.style.transform = '';
                        notification.remove();
                    }, 2000);
                });

                // Add staggered entrance animation
                tag.style.opacity = '0';
                tag.style.transform = 'translateY(20px)';
                tag.style.transition = 'all 0.5s ease';

                setTimeout(() => {
                    tag.style.opacity = '1';
                    tag.style.transform = 'translateY(0)';
                }, 100 * index);
            });

            // Code copy functionality
            const copyCodeBtn = document.querySelector('.copy-code-btn');
            if (copyCodeBtn) {
                copyCodeBtn.addEventListener('click', function () {
                    const codeBlock = this.closest('.code-block').querySelector('code');
                    const code = codeBlock.textContent;

                    navigator.clipboard.writeText(code).then(() => {
                        this.innerHTML = '<i class="fas fa-check"></i> Copied!';
                        this.style.background = 'var(--success)';

                        setTimeout(() => {
                            this.innerHTML = '<i class="fas fa-copy"></i> Copy';
                            this.style.background = '';
                        }, 2000);
                    });
                });
            }

            // Table of Contents functionality
            const tocLinks = document.querySelectorAll('.toc-link');
            const tocItems = document.querySelectorAll('.toc-item');

            tocLinks.forEach((link, index) => {
                link.addEventListener('click', function (e) {
                    e.preventDefault();

                    // Remove active class from all items
                    tocItems.forEach(item => item.classList.remove('active'));

                    // Add active class to clicked item
                    this.closest('.toc-item').classList.add('active');

                    // Smooth scroll animation
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId) ||
                        document.querySelector('.content-heading');

                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });

            // Related articles hover effects
            const relatedItems = document.querySelectorAll('.related-article-item');
            relatedItems.forEach(item => {
                item.addEventListener('mouseenter', function () {
                    const image = this.querySelector('.related-image img');
                    const overlay = this.querySelector('.related-overlay');

                    if (image) image.style.transform = 'scale(1.15) rotate(2deg)';
                    if (overlay) overlay.style.opacity = '1';
                });

                item.addEventListener('mouseleave', function () {
                    const image = this.querySelector('.related-image img');
                    const overlay = this.querySelector('.related-overlay');

                    if (image) image.style.transform = 'scale(1) rotate(0deg)';
                    if (overlay) overlay.style.opacity = '0';
                });

                // Click to navigate
                item.addEventListener('click', function () {
                    // Simulate navigation
                    this.style.transform = 'scale(0.98)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                        // window.location.href = 'blog-detail.html'; // Uncomment for actual navigation
                    }, 150);
                });
            });

            // Newsletter form functionality
            const newsletterForm = document.querySelector('.newsletter-form');
            if (newsletterForm) {
                newsletterForm.addEventListener('submit', function (e) {
                    e.preventDefault();

                    const input = this.querySelector('.newsletter-input');
                    const button = this.querySelector('.newsletter-btn');
                    const icon = button.querySelector('i');

                    if (input.value.trim() === '') {
                        input.style.borderColor = 'var(--danger)';
                        input.focus();
                        return;
                    }

                    // Success animation
                    input.style.borderColor = 'var(--success)';
                    icon.className = 'fas fa-check';
                    button.style.background = 'var(--success)';

                    // Reset after 2 seconds
                    setTimeout(() => {
                        input.value = '';
                        input.style.borderColor = 'var(--accent-primary)';
                        icon.className = 'fas fa-paper-plane';
                        button.style.background = 'var(--accent-primary)';
                    }, 2000);
                });
            }

            // Author social links hover effects
            const authorSocialLinks = document.querySelectorAll('.author-social-link');
            authorSocialLinks.forEach(link => {
                link.addEventListener('mouseenter', function () {
                    this.style.transform = 'translateY(-5px) scale(1.2) rotate(10deg)';
                });

                link.addEventListener('mouseleave', function () {
                    this.style.transform = 'translateY(0) scale(1) rotate(0deg)';
                });
            });

            // Sidebar widgets hover effects
            const sidebarWidgets = document.querySelectorAll('.sidebar-widget');
            sidebarWidgets.forEach(widget => {
                widget.addEventListener('mouseenter', function () {
                    this.style.transform = 'translateY(-5px) scale(1.02)';
                    this.style.boxShadow = 'var(--cyber-glow)';
                    this.style.borderColor = 'var(--cyber-accent)';
                });

                widget.addEventListener('mouseleave', function () {
                    this.style.transform = 'translateY(0) scale(1)';
                    this.style.boxShadow = '';
                    this.style.borderColor = '';
                });
            });

            // Floating particles interaction
            const particles = document.querySelectorAll('.floating-particles-bg .particle');
            particles.forEach((particle, index) => {
                particle.addEventListener('mouseenter', function () {
                    this.style.transform = 'scale(4)';
                    this.style.boxShadow = '0 0 30px var(--accent-primary)';
                    this.style.zIndex = '10';
                });

                particle.addEventListener('mouseleave', function () {
                    this.style.transform = '';
                    this.style.boxShadow = '';
                    this.style.zIndex = '';
                });

                // Add random movement
                setInterval(() => {
                    const randomX = Math.random() * 15 - 7.5;
                    const randomY = Math.random() * 15 - 7.5;
                    particle.style.transform += ` translate(${randomX}px, ${randomY}px)`;
                }, 3500 + index * 800);
            });

            // Breadcrumb hover effects
            const breadcrumbLinks = document.querySelectorAll('.breadcrumb-item a');
            breadcrumbLinks.forEach(link => {
                link.addEventListener('mouseenter', function () {
                    this.style.transform = 'translateX(5px)';
                    this.style.textShadow = '0 0 10px var(--accent-primary)';
                });

                link.addEventListener('mouseleave', function () {
                    this.style.transform = 'translateX(0)';
                    this.style.textShadow = '';
                });
            });

            // Highlight box animation on scroll
            const highlightBoxes = document.querySelectorAll('.highlight-box');
            const observerOptions = {
                threshold: 0.3,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.transform = 'translateX(0)';
                        entry.target.style.opacity = '1';

                        // Trigger sweep animation
                        const sweep = entry.target.querySelector('::before');
                        if (sweep) {
                            entry.target.style.animation = 'highlight-sweep 2s ease-in-out';
                        }
                    }
                });
            }, observerOptions);

            highlightBoxes.forEach(box => {
                box.style.transform = 'translateX(-30px)';
                box.style.opacity = '0.7';
                box.style.transition = 'all 0.6s ease';
                observer.observe(box);
            });

            // Smooth scrolling for all anchor links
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
        });


