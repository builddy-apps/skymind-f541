// Scroll-based animation system
document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for reveal animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Calculate stagger delay from class name (stagger-1 to stagger-6)
                const staggerMatch = entry.target.className.match(/stagger-(\d)/);
                const delay = staggerMatch ? parseInt(staggerMatch[1]) * 100 : 0;
                
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, delay);
                
                // Stop observing once revealed
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with reveal class
    document.querySelectorAll('.reveal').forEach(el => {
        // Set initial state for animation
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        revealObserver.observe(el);
    });

    // Scroll progress indicator
    function updateScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        if (!progressBar) return;
        
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = `${Math.min(scrollPercent, 100)}%`;
    }

    // Navbar frosted glass activation
    function updateNavbar() {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;
        
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.classList.remove('scrolled');
            navbar.style.boxShadow = 'none';
        }
    }

    // Parallax effect on hero content
    function updateParallax() {
        const hero = document.getElementById('hero');
        if (!hero) return;
        
        const heroContent = hero.querySelector('.relative.z-10');
        if (!heroContent) return;
        
        const scrolled = window.scrollY;
        const maxScroll = hero.offsetHeight;
        
        // Only animate when hero is in view
        if (scrolled < maxScroll) {
            const parallaxY = scrolled * 0.4;
            const opacity = Math.max(1 - (scrolled * 0.002), 0);
            
            heroContent.style.transform = `translateY(${parallaxY}px)`;
            heroContent.style.opacity = opacity;
            heroContent.style.transition = 'none';
        }
    }

    // Throttled scroll handler for better performance
    let ticking = false;
    function onScroll() {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateScrollProgress();
                updateNavbar();
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (!target) return;
            
            const navbar = document.getElementById('navbar');
            const navbarHeight = navbar ? navbar.offsetHeight : 0;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        });
    });

    // Initial state setup
    updateScrollProgress();
    updateNavbar();

    // Add CSS for active reveal state
    const style = document.createElement('style');
    style.textContent = `
        .reveal.active {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
});