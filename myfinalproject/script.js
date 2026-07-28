const contactForm = document.querySelector('.contact-form');
const successMessage = document.querySelector('.success-message');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
   
    successMessage.style.display = 'block';
    
    contactForm.reset();
});
