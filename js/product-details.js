// Add this to your script.js file or include it at the bottom of your HTML

document.addEventListener('DOMContentLoaded', function() {
    // Create back to top button element
    const backToTopBtn = document.createElement('a');
    backToTopBtn.classList.add('back-to-top');
    backToTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    backToTopBtn.setAttribute('href', '#');
    document.body.appendChild(backToTopBtn);
    
    // Show/hide back to top button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Smooth scroll to top when clicking the button
    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Fix for active menu in header
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu li a');
    
    // First, remove active class from all links
    navLinks.forEach(link => {
        link.parentElement.classList.remove('active');
    });
    
    // Set active class for current page
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.parentElement.classList.add('active');
        }
    });
});

// Add this JavaScript code to your script.js file or before the closing </body> tag
document.addEventListener('DOMContentLoaded', function() {
    const enquiryBtn = document.getElementById('enquiryBtn');
    const enquiryModal = document.getElementById('enquiryModal');
    const closeBtn = document.querySelector('.close-btn');
    const enquiryForm = document.getElementById('enquiryForm');
  
    // Open modal when button is clicked
    enquiryBtn.addEventListener('click', function() {
      enquiryModal.style.display = 'block';
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    });
  
    // Close modal when X is clicked
    closeBtn.addEventListener('click', function() {
      enquiryModal.style.display = 'none';
      document.body.style.overflow = 'auto'; // Re-enable scrolling
    });
  
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
      if (event.target === enquiryModal) {
        enquiryModal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scrolling
      }
    });
  
    // Form submission (you'll need to add your form handling logic)
    enquiryForm.addEventListener('submit', function(event) {
      event.preventDefault();
      
      // You can add form validation here
      
      // Form data collection
      const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        countryCode: document.getElementById('countryCode').value,
        mobileNumber: document.getElementById('mobileNumber').value,
        email: document.getElementById('email').value,
        enquiryType: document.getElementById('enquiryType').value,
        companyName: document.getElementById('companyName').value,
        country: document.getElementById('country').value,
        city: document.getElementById('city').value,
        description: document.getElementById('description').value,
        budget: document.getElementById('budget').value
      };
      
      // Here you would typically send the data to your server
      console.log('Form submission:', formData);
      
      // For demonstration, show success message and close modal
      alert('Your enquiry has been submitted successfully!');
      enquiryModal.style.display = 'none';
      document.body.style.overflow = 'auto';
      enquiryForm.reset();
    });
  });

  // Add this initialization code to your existing JavaScript
document.addEventListener('DOMContentLoaded', function() {
// Initialize intl-tel-input
const phoneInput = document.querySelector("#mobileNumber");
const iti = window.intlTelInput(phoneInput, {
    initialCountry: "ae", // Set UAE as default
    preferredCountries: ["ae", "sa", "qa", "bh", "kw", "om"], // Gulf countries first
    separateDialCode: true,
    utilsScript: "https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.13/js/utils.js",
});

// Store the instance for later use in form validation
window.phoneInputInstance = iti;

// Update the form submission handler to get the full international number
const enquiryForm = document.getElementById('enquiryForm');
enquiryForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Validate phone number
    if (!iti.isValidNumber()) {
    alert("Please enter a valid phone number.");
    return;
    }
    
    // Form data collection
    const formData = {
    firstName: document.getElementById('firstName').value,
    lastName: document.getElementById('lastName').value,
    phoneNumber: iti.getNumber(), // This gets the full international number
    email: document.getElementById('email').value,
    enquiryType: document.getElementById('enquiryType').value,
    companyName: document.getElementById('companyName').value,
    country: document.getElementById('country').value,
    city: document.getElementById('city').value,
    description: document.getElementById('description').value,
    budget: document.getElementById('budget').value
    };
    
    // Here you would typically send the data to your server
    console.log('Form submission:', formData);
    
    // For demonstration, show success message and close modal
    alert('Your enquiry has been submitted successfully!');
    document.getElementById('enquiryModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    enquiryForm.reset();
});

});