// Initialize intl-tel-input when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the phone input
    const phoneInput = document.querySelector("#phone");
    if (phoneInput) {
        const iti = window.intlTelInput(phoneInput, {
            initialCountry: "ae", // Set initial country to UAE
            preferredCountries: ["ae", "sa", "qa", "kw", "om", "bh"], // GCC countries preferred
            separateDialCode: true,
            utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.13/js/utils.js",
        });
        
        // Add validation listener for proper phone number format
        phoneInput.addEventListener('blur', function() {
            if (phoneInput.value.trim()) {
                if (iti.isValidNumber()) {
                    phoneInput.classList.remove('error');
                } else {
                    phoneInput.classList.add('error');
                }
            }
        });
        
        // Form submission handler
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(event) {
                event.preventDefault();
                
                // Check phone number validity
                if (!iti.isValidNumber()) {
                    alert('Please enter a valid phone number.');
                    return;
                }
                
                // Get the full international number
                const fullNumber = iti.getNumber();
                
                // Here you would normally send the form data to your server
                // This is just a placeholder to show what would happen
                alert('Form submitted successfully!\nWe will contact you soon.');
                contactForm.reset();
            });
        }
    }
    
    // Smooth scroll for CTA button
    const ctaButton = document.querySelector('.cta-btn');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    }
    
});