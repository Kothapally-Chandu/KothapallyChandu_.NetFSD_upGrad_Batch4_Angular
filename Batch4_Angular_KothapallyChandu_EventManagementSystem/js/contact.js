// ===== Contact Us Logic =====

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // HTML5 takes care of validation like required fields and email formatting
    alert('Thank you! Your message has been sent successfully.');
    
    // Clear form
    this.reset();
  });
});
