// ===== IndexedDB Data Layer for upGrad EMS =====

const DB_NAME = 'UpgradEMS';
const DB_VERSION = 1;
const STORE_NAME = 'events';

// Default seed events
const SEED_EVENTS = [
  {
    id: '101',
    name: 'Dev Tech',
    category: 'Tech & Innovations',
    date: '2026-03-04',
    time: '15:15',
    url: 'https://upgrad.com/events/dev-tech'
  },
  {
    id: '102',
    name: 'MCT Summit',
    category: 'Tech & Innovations',
    date: '2026-03-09',
    time: '14:15',
    url: 'https://upgrad.com/events/mct-summit'
  }
];

/**
 * Open / initialize the IndexedDB database.
 * Seeds default events on first creation.
 * @returns {Promise<IDBDatabase>}
 */
function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = function (e) {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: 'id' });
        // Seed default events
        SEED_EVENTS.forEach(event => store.add(event));
      }
    };

    request.onsuccess = function (e) {
      resolve(e.target.result);
    };

    request.onerror = function (e) {
      reject('IndexedDB error: ' + e.target.errorCode);
    };
  });
}

/**
 * Add a new event to the database.
 * @param {Object} event
 * @returns {Promise<void>}
 */
function addEvent(event) {
  return new Promise((resolve, reject) => {
    initDB().then(db => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.add(event);

      request.onsuccess = () => resolve();
      request.onerror = () => reject('Failed to add event. ID may already exist.');
      tx.oncomplete = () => db.close();
    }).catch(reject);
  });
}

/**
 * Get all events from the database.
 * @returns {Promise<Array>}
 */
function getAllEvents() {
  return new Promise((resolve, reject) => {
    initDB().then(db => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject('Failed to retrieve events.');
      tx.oncomplete = () => db.close();
    }).catch(reject);
  });
}

/**
 * Get a single event by ID.
 * @param {string} id
 * @returns {Promise<Object|undefined>}
 */
function getEventById(id) {
  return new Promise((resolve, reject) => {
    initDB().then(db => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(id);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject('Failed to get event.');
      tx.oncomplete = () => db.close();
    }).catch(reject);
  });
}

/**
 * Delete an event by ID.
 * @param {string} id
 * @returns {Promise<void>}
 */
function deleteEvent(id) {
  return new Promise((resolve, reject) => {
    initDB().then(db => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const request = store.delete(id);

      request.onsuccess = () => resolve();
      request.onerror = () => reject('Failed to delete event.');
      tx.oncomplete = () => db.close();
    }).catch(reject);
  });
}
