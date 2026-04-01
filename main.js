// Header Scroll Effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Scroll Reveal Animation (Intersection Observer)
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Once revealed, unobserve to improve performance
            revealObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Form Submission Handling (Basic)
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const button = contactForm.querySelector('button');
        const originalText = button.textContent;
        
        button.textContent = "Sending...";
        button.disabled = true;
        
        // Simulating a successful send
        setTimeout(() => {
            alert("Thank you for your message, Abdul Varis Amani will get back to you soon!");
            contactForm.reset();
            button.textContent = originalText;
            button.disabled = false;
        }, 1500);
    });
}

// Typing Animation Simulation for Hero subtitle
function typeEffect() {
    const subtitle = document.querySelector('.hero-content .subtitle');
    if (!subtitle) return;
    
    subtitle.style.borderRight = "2px solid rgba(255,255,255,0.7)";
    subtitle.style.display = "inline-block";
    subtitle.style.whiteSpace = "nowrap";
    subtitle.style.overflow = "hidden";
    subtitle.style.width = "0";
    
    setTimeout(() => {
        subtitle.style.transition = "width 2s steps(40, end)";
        subtitle.style.width = "100%";
    }, 500);
}

// Initialize typing effect
// typeEffect();
