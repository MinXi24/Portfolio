// Smooth scroll behavior for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active nav link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active style to nav links
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--secondary-color) !important;
        border-bottom: 2px solid var(--secondary-color);
        padding-bottom: 3px;
    }
`;
document.head.appendChild(style);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all experience items and project cards
document.querySelectorAll('.experience-item, .project-card, .highlight').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Add fade-in animation
const animation = document.createElement('style');
animation.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(animation);

// Form submission (if contact form is added)
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Thank you for your message! I will get back to you soon.');
        this.reset();
    });
}

// FYP Modal Functions
function openFYPModal() {
    const modal = document.getElementById('fypModal');
    const video = document.getElementById('fypVideo');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    // Pause any other videos that might be playing
    video.pause();
}

function closeFYPModal() {
    const modal = document.getElementById('fypModal');
    const video = document.getElementById('fypVideo');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
    // Stop and reset the video
    video.pause();
    video.currentTime = 0;
}

// AI Modal Functions
function openAIModal() {
    const modal = document.getElementById('aiModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeAIModal() {
    const modal = document.getElementById('aiModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// APP Modal Functions
function openAppModal() {
    const modal = document.getElementById('appModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeAppModal() {
    const modal = document.getElementById('appModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Photography Modal Functions
function openPhotographyModal() {
    const modal = document.getElementById('photographyModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closePhotographyModal() {
    const modal = document.getElementById('photographyModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Volunteering Modal Functions
function openVolunteeringModal() {
    const modal = document.getElementById('volunteeringModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeVolunteeringModal() {
    const modal = document.getElementById('volunteeringModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Design Modal Functions
function openDesignModal() {
    const modal = document.getElementById('designModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeDesignModal() {
    const modal = document.getElementById('designModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Immersive Media Modal Functions
function openImmersiveModal() {
    const modal = document.getElementById('immersiveModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeImmersiveModal() {
    const modal = document.getElementById('immersiveModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    const fypModal = document.getElementById('fypModal');
    const photographyModal = document.getElementById('photographyModal');
    const aiModal = document.getElementById('aiModal');
    const appModal = document.getElementById('appModal');
    const volunteeringModal = document.getElementById('volunteeringModal');
    const designModal = document.getElementById('designModal');
    const immersiveModal = document.getElementById('immersiveModal');
    if (event.target === fypModal) {
        closeFYPModal();
    }
    if (event.target === photographyModal) {
        closePhotographyModal();
    }
    if (event.target === aiModal) {
        closeAIModal();
    }
    if (event.target === appModal) {
        closeAppModal();
    }
    if (event.target === volunteeringModal) {
        closeVolunteeringModal();
    }
    if (event.target === designModal) {
        closeDesignModal();
    }
    if (event.target === immersiveModal) {
        closeImmersiveModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const fypModal = document.getElementById('fypModal');
        const photographyModal = document.getElementById('photographyModal');
        const aiModal = document.getElementById('aiModal');
        const appModal = document.getElementById('appModal');
        const volunteeringModal = document.getElementById('volunteeringModal');
        const designModal = document.getElementById('designModal');
        const immersiveModal = document.getElementById('immersiveModal');
        if (fypModal.style.display === 'block') {
            closeFYPModal();
        }
        if (photographyModal.style.display === 'block') {
            closePhotographyModal();
        }
        if (aiModal.style.display === 'block') {
            closeAIModal();
        }
        if (appModal.style.display === 'block') {
            closeAppModal();
        }
        if (volunteeringModal.style.display === 'block') {
            closeVolunteeringModal();
        }
        if (designModal.style.display === 'block') {
            closeDesignModal();
        }
        if (immersiveModal.style.display === 'block') {
            closeImmersiveModal();
        }
    }
});

console.log('Portfolio website loaded successfully!');
