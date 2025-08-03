// JavaScript for Projects & Clients Page

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set up continuous marquee for client logos
    setupMarquee();
    
    // Initialize image lazy loading
    lazyLoadImages();
});

// Function to set up continuous marquee for client logos
function setupMarquee() {
    // Get the marquee content container
    const marqueeContent = document.querySelector('.marquee-content');
    
    if (!marqueeContent) return;
    
    // Clone all client logos to create a seamless infinite scroll effect
    const clientLogos = marqueeContent.querySelectorAll('.client-logo');
    
    // Only proceed if there are client logos
    if (clientLogos.length === 0) return;
    
    // Clone each logo and append to the marquee content
    clientLogos.forEach(logo => {
        const clone = logo.cloneNode(true);
        marqueeContent.appendChild(clone);
    });
}

// Function to lazy load images for better performance
function lazyLoadImages() {
    // Check if the IntersectionObserver API is available
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                    }
                    
                    imageObserver.unobserve(img);
                }
            });
        });
        
        // Target all images with data-src attribute
        const imgs = document.querySelectorAll('img[data-src]');
        imgs.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback for browsers that don't support IntersectionObserver
        const imgs = document.querySelectorAll('img[data-src]');
        imgs.forEach(img => {
            img.src = img.getAttribute('data-src');
            img.removeAttribute('data-src');
        });
    }
}

// Filter projects functionality if needed
const filterButtons = document.querySelectorAll('.filter-btn');
if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filterValue = this.getAttribute('data-filter');
            
            // Get all project cards
            const projectCards = document.querySelectorAll('.project-card');
            
            // Show/hide cards based on filter
            projectCards.forEach(card => {
                if (filterValue === 'all') {
                    card.style.display = 'block';
                } else {
                    if (card.classList.contains(filterValue)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });
}