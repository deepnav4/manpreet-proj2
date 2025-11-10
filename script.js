// Hamburger Menu & Sidebar
function openSidebar() {
    const mobileSidebar = document.getElementById('mobileSidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    
    if (mobileSidebar) mobileSidebar.classList.add('active');
    if (sidebarOverlay) sidebarOverlay.classList.add('active');
    if (hamburgerMenu) hamburgerMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    const mobileSidebar = document.getElementById('mobileSidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    
    if (mobileSidebar) mobileSidebar.classList.remove('active');
    if (sidebarOverlay) sidebarOverlay.classList.remove('active');
    if (hamburgerMenu) hamburgerMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// Add event listeners when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const hamburgerMenu = document.getElementById('hamburgerMenu');
    const sidebarClose = document.getElementById('sidebarClose');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    
    if (hamburgerMenu) {
        hamburgerMenu.addEventListener('click', openSidebar);
    }
    
    if (sidebarClose) {
        sidebarClose.addEventListener('click', closeSidebar);
    }
    
    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeSidebar);
    }
});

// Carousel functionality
let currentSlide = 0;
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');

function updateCarousel(index) {
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
    currentSlide = index;
}

// Previous slide
if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentSlide = (currentSlide - 1 + indicators.length) % indicators.length;
        updateCarousel(currentSlide);
    });
}

// Next slide
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentSlide = (currentSlide + 1) % indicators.length;
        updateCarousel(currentSlide);
    });
}

// Indicator click
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        updateCarousel(index);
    });
});

// Auto-slide every 5 seconds
setInterval(() => {
    currentSlide = (currentSlide + 1) % indicators.length;
    updateCarousel(currentSlide);
}, 5000);

// Smooth scroll for anchor links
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

// Add scroll animation for sections
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all major sections
const sections = document.querySelectorAll('.intro, .products, .rnd-section, .facilities-section, .partners, .global-section, .blogs');
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Add hover effect to product cards
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
        this.style.boxShadow = '0 15px 40px rgba(0, 146, 71, 0.2)';
        this.style.transition = 'all 0.3s ease';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = 'none';
    });
});

// Add active state to navigation on scroll
window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    
    // Add shadow to header on scroll
    const header = document.querySelector('.header');
    if (scrollPosition > 50) {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.boxShadow = 'none';
    }
});

// Blog card hover animation
const blogCards = document.querySelectorAll('.blog-card');
blogCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        const img = this.querySelector('.blog-image img');
        if (img) {
            img.style.transform = 'scale(1.1)';
            img.style.transition = 'transform 0.5s ease';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        const img = this.querySelector('.blog-image img');
        if (img) {
            img.style.transform = 'scale(1)';
        }
    });
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Mobile menu toggle (if needed in future)
const mobileMenuToggle = () => {
    const nav = document.querySelector('.navigation');
    if (window.innerWidth <= 768) {
        // Add mobile menu functionality here if needed
        console.log('Mobile view');
    }
};

window.addEventListener('resize', mobileMenuToggle);
mobileMenuToggle();

console.log('Western Refrigeration - Landing Page Loaded Successfully');
