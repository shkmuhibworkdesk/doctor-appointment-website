// ===== Tooba Homeo Clinic - Interactive Features =====

// ===== EmailJS Configuration =====
// IMPORTANT: You need to set up EmailJS to make email functionality work
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add your Gmail service (or other email provider)
// 3. Create two email templates:
//    - Template 1 (for clinic): "new_appointment" - receives appointment details
//    - Template 2 (for patient): "appointment_confirmation" - confirmation to patient
// 4. Replace the values below with your actual EmailJS credentials

const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'YOUR_PUBLIC_KEY',      // Get from EmailJS Dashboard > Account > API Keys
    SERVICE_ID: 'YOUR_SERVICE_ID',       // Get from EmailJS Dashboard > Email Services
    CLINIC_TEMPLATE_ID: 'new_appointment',        // Template for clinic notification
    PATIENT_TEMPLATE_ID: 'appointment_confirmation' // Template for patient confirmation
};

// Clinic email where appointment requests will be sent
const CLINIC_EMAIL = 'naeemshk@gmail.com';

// Initialize EmailJS
document.addEventListener('DOMContentLoaded', function () {
    // Initialize EmailJS with your public key
    if (typeof emailjs !== 'undefined') {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    }

    // Initialize all features
    initMobileNav();
    initSmoothScroll();
    initHeaderScroll();
    initBookingForm();
    initDatePicker();
    initAnimations();
});

// ===== Mobile Navigation Toggle =====
function initMobileNav() {
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    if (mobileToggle && navLinks) {
        mobileToggle.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            mobileToggle.classList.toggle('active');
        });

        // Close menu when clicking on a link
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileToggle.classList.remove('active');
            });
        });
    }
}

// ===== Smooth Scrolling =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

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

// ===== Header Scroll Effect =====
function initHeaderScroll() {
    const header = document.getElementById('header');

    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

// ===== Booking Form Submission with EmailJS =====
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');

    if (form) {
        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            // Show loading state
            submitBtn.disabled = true;
            btnText.textContent = 'Sending...';

            // Collect form data
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());

            // Prepare email template parameters
            const templateParams = {
                // For clinic notification
                to_email: CLINIC_EMAIL,
                from_name: `${data.firstName} ${data.lastName}`,
                from_email: data.email,
                phone: data.phone,
                service_type: data.serviceType,
                preferred_date: data.date,
                preferred_time: data.time || 'Not specified',
                message: data.message || 'No additional message',

                // For patient confirmation
                patient_name: data.firstName,
                patient_email: data.email
            };

            try {
                // Check if EmailJS is properly configured
                if (EMAILJS_CONFIG.PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
                    // EmailJS not configured - show instructions
                    console.log('EmailJS not configured. Form data:', data);
                    console.log('To enable email functionality:');
                    console.log('1. Sign up at https://www.emailjs.com/');
                    console.log('2. Update EMAILJS_CONFIG in script.js');

                    // Still show success for demo purposes
                    showSuccessModal();
                    form.reset();
                } else {
                    // Send email to clinic
                    await emailjs.send(
                        EMAILJS_CONFIG.SERVICE_ID,
                        EMAILJS_CONFIG.CLINIC_TEMPLATE_ID,
                        templateParams
                    );

                    // Send confirmation email to patient
                    await emailjs.send(
                        EMAILJS_CONFIG.SERVICE_ID,
                        EMAILJS_CONFIG.PATIENT_TEMPLATE_ID,
                        templateParams
                    );

                    // Show success modal
                    showSuccessModal();
                    form.reset();
                }
            } catch (error) {
                console.error('Email error:', error);
                showErrorModal('Failed to send appointment request. Please try again or call us directly.');
            } finally {
                // Reset button state
                submitBtn.disabled = false;
                btnText.textContent = 'Submit Request';
            }
        });
    }
}

// ===== Show Success Modal =====
function showSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.add('active');
    }
}

// ===== Close Success Modal =====
function closeModal() {
    const modal = document.getElementById('successModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// ===== Show Error Modal =====
function showErrorModal(message) {
    const modal = document.getElementById('errorModal');
    const errorMessage = document.getElementById('errorMessage');
    if (modal) {
        if (errorMessage && message) {
            errorMessage.textContent = message;
        }
        modal.classList.add('active');
    }
}

// ===== Close Error Modal =====
function closeErrorModal() {
    const modal = document.getElementById('errorModal');
    if (modal) {
        modal.classList.remove('active');
    }
}

// Close modals when clicking outside
document.addEventListener('click', function (e) {
    const successModal = document.getElementById('successModal');
    const errorModal = document.getElementById('errorModal');

    if (successModal && e.target === successModal) {
        successModal.classList.remove('active');
    }
    if (errorModal && e.target === errorModal) {
        errorModal.classList.remove('active');
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeModal();
        closeErrorModal();
    }
});

// ===== Date Picker - Set Minimum Date =====
function initDatePicker() {
    const dateInput = document.getElementById('date');

    if (dateInput) {
        // Set minimum date to today
        const today = new Date();
        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');
        dateInput.min = `${year}-${month}-${day}`;

        // Set maximum date to 3 months from now
        const maxDate = new Date();
        maxDate.setMonth(maxDate.getMonth() + 3);
        const maxYear = maxDate.getFullYear();
        const maxMonth = String(maxDate.getMonth() + 1).padStart(2, '0');
        const maxDay = String(maxDate.getDate()).padStart(2, '0');
        dateInput.max = `${maxYear}-${maxMonth}-${maxDay}`;
    }
}

// ===== Scroll Animations =====
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.service-card, .doctor-card, .booking-form-wrapper');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add animate-in class effect
const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// ===== Service Type Selection Enhancement =====
document.querySelectorAll('.service-type-option input').forEach(input => {
    input.addEventListener('change', function () {
        document.querySelectorAll('.service-type-option label').forEach(label => {
            label.style.transform = 'scale(1)';
        });
        if (this.checked) {
            this.nextElementSibling.style.transform = 'scale(1.02)';
        }
    });
});
