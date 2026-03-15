// ===== Home Page Logic =====

document.addEventListener('DOMContentLoaded', () => {
  loadEvents();
});

/**
 * Load events from IndexedDB and display them
 */
async function loadEvents() {
  try {
    const events = await getAllEvents();
    const container = document.getElementById('eventsContainer');
    
    if (events.length === 0) {
      container.innerHTML = '<div class="col-12 text-center"><p>No upcoming events at the moment.</p></div>';
      return;
    }

    container.innerHTML = events.map(event => createEventCard(event)).join('');
  } catch (error) {
    console.error('Error loading events:', error);
    document.getElementById('eventsContainer').innerHTML = 
      '<div class="col-12 text-center text-danger"><p>Failed to load events.</p></div>';
  }
}

/**
 * Generate HTML for an event card
 * @param {Object} event
 * @returns {string} HTML string
 */
function createEventCard(event) {
  return `
    <div class="col-md-6 col-lg-4">
      <div class="card event-card p-3">
        <div class="card-body">
          <h5 class="card-title mb-3">${event.name}</h5>
          
          <div class="mb-2">
            <strong>Category:</strong> <span>${event.category}</span>
          </div>
          <div class="mb-2">
            <strong>Date:</strong> <span>${event.date}</span>
          </div>
          <div class="mb-4">
            <strong>Time:</strong> <span>${event.time}</span>
          </div>
          
          <a href="register.html?id=${event.id}" class="btn btn-register">Register</a>
        </div>
      </div>
    </div>
  `;
}
