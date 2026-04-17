// SkyMind App - Main Application Logic

document.addEventListener('DOMContentLoaded', () => {
    initContactForm();
    initNewsletterForm();
    initTestimonialsCarousel();
});

// Toast Notification System
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');
    const toastInner = toast.querySelector('.toast');
    
    if (!toast || !toastMsg || !toastInner) return;
    
    toastMsg.textContent = message;
    
    const icon = toastInner.querySelector('svg');
    if (icon) {
        if (type === 'success') {
            icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>';
            icon.classList.remove('text-red-400', 'dark:text-red-600');
            icon.classList.add('text-emerald-400', 'dark:text-emerald-600');
        } else {
            icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>';
            icon.classList.remove('text-emerald-400', 'dark:text-emerald-600');
            icon.classList.add('text-red-400', 'dark:text-red-600');
        }
    }
    
    toast.classList.remove('hidden');
    toastInner.style.opacity = '0';
    toastInner.style.transform = 'translateY(20px)';
    
    requestAnimationFrame(() => {
        toastInner.style.transition = 'all 0.3s ease-out';
        toastInner.style.opacity = '1';
        toastInner.style.transform = 'translateY(0)';
    });
    
    setTimeout(hideToast, 4000);
}

function hideToast() {
    const toast = document.getElementById('toast');
    const toastInner = toast.querySelector('.toast');
    
    if (!toast || !toastInner) return;
    
    toastInner.style.opacity = '0';
    toastInner.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 300);
}

// Email Validation Helper
function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Contact Form Handling
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    
    const nameError = document.getElementById('contact-name-error');
    const emailError = document.getElementById('contact-email-error');
    const messageError = document.getElementById('contact-message-error');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Reset errors
        nameInput.classList.remove('border-red-500', 'focus:ring-red-500');
        emailInput.classList.remove('border-red-500', 'focus:ring-red-500');
        messageInput.classList.remove('border-red-500', 'focus:ring-red-500');
        nameError.classList.add('hidden');
        emailError.classList.add('hidden');
        messageError.classList.add('hidden');
        
        // Client-side validation
        let isValid = true;
        
        if (!nameInput.value.trim()) {
            nameInput.classList.add('border-red-500', 'focus:ring-red-500');
            nameError.textContent = 'Name is required';
            nameError.classList.remove('hidden');
            isValid = false;
        }
        
        if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
            emailInput.classList.add('border-red-500', 'focus:ring-red-500');
            emailError.textContent = 'Valid email is required';
            emailError.classList.remove('hidden');
            isValid = false;
        }
        
        if (!messageInput.value.trim()) {
            messageInput.classList.add('border-red-500', 'focus:ring-red-500');
            messageError.textContent = 'Message is required';
            messageError.classList.remove('hidden');
            isValid = false;
        }
        
        if (!isValid) return;
        
        // API call
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    message: messageInput.value.trim()
                })
            });
            
            if (!res.ok) throw new Error('Failed to send message');
            
            const data = await res.json();
            
            if (data.success) {
                showToast('Message sent successfully!', 'success');
                form.reset();
            } else {
                showToast(data.error || 'Failed to send message', 'error');
            }
        } catch (err) {
            showToast('Network error. Please try again.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
}

// Newsletter Subscription
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    
    const emailInput = document.getElementById('newsletter-email');
    const errorEl = document.getElementById('newsletter-error');
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Reset error
        emailInput.classList.remove('border-red-500');
        if (errorEl) errorEl.classList.add('hidden');
        
        // Client-side validation
        const email = emailInput.value.trim();
        if (!email || !isValidEmail(email)) {
            emailInput.classList.add('border-red-500');
            if (errorEl) {
                errorEl.textContent = 'Valid email is required';
                errorEl.classList.remove('hidden');
            }
            return;
        }
        
        // API call
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = '...';
        
        try {
            const res = await fetch('/api/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });
            
            const data = await res.json();
            
            if (res.ok && data.success) {
                showToast('Successfully subscribed!', 'success');
                form.reset();
            } else if (res.status === 409) {
                showToast(data.error || 'Email already subscribed', 'error');
                form.reset();
            } else {
                showToast(data.error || 'Failed to subscribe', 'error');
            }
        } catch (err) {
            showToast('Network error. Please try again.', 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });
}

// Testimonials Carousel
let currentSlide = 0;
let autoRotateInterval = null;

function initTestimonialsCarousel() {
    const slides = document.querySelectorAll('.testimonial-slide');
    if (slides.length === 0) return;
    
    startAutoRotate();
    
    const track = document.getElementById('testimonial-track');
    if (track) {
        track.addEventListener('mouseenter', stopAutoRotate);
        track.addEventListener('mouseleave', startAutoRotate);
    }
}

function startAutoRotate() {
    stopAutoRotate();
    autoRotateInterval = setInterval(() => {
        nextTestimonial();
    }, 6000);
}

function stopAutoRotate() {
    if (autoRotateInterval) {
        clearInterval(autoRotateInterval);
        autoRotateInterval = null;
    }
}

function nextTestimonial() {
    const slides = document.querySelectorAll('.testimonial-slide');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

function prevTestimonial() {
    const slides = document.querySelectorAll('.testimonial-slide');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    
    stopAutoRotate();
    startAutoRotate();
}