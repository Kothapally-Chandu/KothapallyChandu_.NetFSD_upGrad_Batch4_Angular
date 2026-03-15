// ===== Event Registration Logic =====

document.addEventListener('DOMContentLoaded', () => {
  loadEventDetails();

  document.getElementById('registerForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simple validation is handled by HTML5 required attributes
    alert('You are successfully registered to this event!');
    
    // Optional: reset form or redirect to home
    this.reset();
    window.location.href = 'index.html';
  });
});

/**
 * Gets event ID from URL query parameters and loads event details
 */
async function loadEventDetails() {
  const urlParams = new URLSearchParams(window.location.search);
  const eventId = urlParams.get('id');

  if (!eventId) {
    showError();
    return;
  }

  try {
    const event = await getEventById(eventId);
    if (event) {
      document.getElementById('eId').textContent = event.id;
      document.getElementById('eName').textContent = event.name;
      document.getElementById('eCategory').textContent = event.category;
      document.getElementById('eDate').textContent = event.date;
      document.getElementById('eTime').textContent = event.time;

      document.getElementById('eventDetailsCard').style.display = 'block';
      document.getElementById('registrationFormSection').style.display = 'block';
    } else {
      showError();
    }
  } catch (error) {
    console.error('Error fetching event details:', error);
    showError();
  }
}

function showError() {
  document.getElementById('noEventMsg').style.display = 'block';
}
