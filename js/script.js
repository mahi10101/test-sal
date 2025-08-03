// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Hero Slider Functionality
const sliderDots = document.querySelectorAll('.slider-dot');
const heroSection = document.querySelector('.hero');

// Hero background images
const heroImages = [
    '../images/background1.jpg',
    '../images/background2.jpg',
    '../images/background3.jpg'
];

let currentSlide = 0;

// Function to change the slide
function changeSlide(index) {
    currentSlide = index;
    
    // Update background image
    heroSection.style.backgroundImage = `url(${heroImages[index]})`;
    
    // Update active dot
    sliderDots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

// Add click event to dots
sliderDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        changeSlide(index);
    });
});

// Auto slide change
setInterval(() => {
    currentSlide = (currentSlide + 1) % heroImages.length;
    changeSlide(currentSlide);
}, 10000);


document.addEventListener('DOMContentLoaded', function() {
    // Get current page URL
    const currentLocation = window.location.pathname;
    
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-menu li');
    
    // First, remove active class from all links
    navLinks.forEach(li => {
        li.classList.remove('active');
    });
    
    // Loop through the links to find the current page
    navLinks.forEach(li => {
        const link = li.querySelector('a');
        if (!link) return;
        
        const linkPath = link.getAttribute('href');
        
        // Check if the current location contains the link path
        if (currentLocation.includes(linkPath) && linkPath !== '') {
            li.classList.add('active');
        }
        
        // Special case for home page
        if ((currentLocation === '/' || currentLocation.endsWith('index.html')) && 
            (linkPath === 'index.html' || linkPath === './')) {
            li.classList.add('active');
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