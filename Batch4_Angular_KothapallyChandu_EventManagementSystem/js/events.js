// ===== Admin Events Management Logic =====

document.addEventListener('DOMContentLoaded', () => {
  // auth check is in events.html `<script>checkAuth();</script>`
  loadAdminEvents();

  // Add Event
  document.getElementById('addEventForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const newEvent = {
      id: document.getElementById('eventId').value.trim(),
      name: document.getElementById('eventName').value.trim(),
      category: document.getElementById('eventCategory').value,
      date: document.getElementById('eventDate').value,
      time: document.getElementById('eventTime').value,
      url: document.getElementById('eventUrl').value.trim()
    };

    try {
      await addEvent(newEvent);
      alert('Event added successfully!');
      this.reset();
      loadAdminEvents();
    } catch (err) {
      alert(err);
    }
  });

  // Search Events
  document.getElementById('searchBtn').addEventListener('click', async () => {
    const criteria = document.getElementById('searchCriteria').value;
    const term = document.getElementById('searchInput').value.trim().toLowerCase();
    
    if (!term && criteria !== 'category') {
       loadAdminEvents();
       return;
    }

    try {
      const allEvents = await getAllEvents();
      const filtered = allEvents.filter(event => {
        if (criteria === 'id') return event.id.toLowerCase().includes(term);
        if (criteria === 'name') return event.name.toLowerCase().includes(term);
        if (criteria === 'category') return event.category.toLowerCase().includes(term);
        return true;
      });
      renderAdminEvents(filtered);
    } catch (err) {
      console.error(err);
    }
  });
});

/**
 * Load and render all events
 */
async function loadAdminEvents() {
  try {
    const events = await getAllEvents();
    renderAdminEvents(events);
  } catch (err) {
    console.error('Error loading admin events:', err);
  }
}

/**
 * Render events into the DOM
 * @param {Array} events
 */
function renderAdminEvents(events) {
  const container = document.getElementById('adminEventsContainer');
  
  if (events.length === 0) {
    container.innerHTML = '<div class="col-12 text-center text-muted"><p>No events found.</p></div>';
    return;
  }

  container.innerHTML = events.map(event => `
    <div class="col-md-6 col-lg-4" id="card-${event.id}">
      <div class="card event-card p-3 shadow-sm border-0">
        <div class="card-body">
          <h5 class="card-title fw-bold mb-3">${event.name}</h5>
          
          <div class="mb-2"><strong>ID:</strong> <span>${event.id}</span></div>
          <div class="mb-2"><strong>Category:</strong> <span>${event.category}</span></div>
          <div class="mb-2"><strong>Date:</strong> <span>${event.date}</span></div>
          <div class="mb-4"><strong>Time:</strong> <span>${event.time}</span></div>
          
          <div class="mt-auto d-flex flex-column gap-2">
            <a href="${event.url}" target="_blank" class="btn btn-primary d-block fw-medium">Join Event</a>
            <button onclick="handleDelete('${event.id}')" class="btn btn-danger fw-medium">Delete</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

/**
 * Handle Delete button click
 * @param {string} id
 */
async function handleDelete(id) {
  if (confirm('Are you sure you want to delete this event?')) {
    try {
      await deleteEvent(id);
      
      // Remove from DOM dynamically (as per spec)
      const eventCard = document.getElementById(`card-${id}`);
      if (eventCard) {
        eventCard.remove();
      }
    } catch (err) {
      alert(err);
    }
  }
}
