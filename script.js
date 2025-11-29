// Enhanced frontend-only hotel management logic using localStorage with images
const ROOMS = [
  { id: 'R101', name: 'Standard Room', price: 2500, pax: 2, desc: 'Cozy room with queen bed', img: 'room_standard.svg' },
  { id: 'R102', name: 'Deluxe Room', price: 4000, pax: 3, desc: 'Larger room with city view', img: 'room_deluxe.svg' },
  { id: 'R201', name: 'Suite', price: 7000, pax: 4, desc: 'Suite with separate living area', img: 'room_suite.svg' },
  { id: 'R301', name: 'Family Room', price: 5500, pax: 4, desc: 'Perfect for families', img: 'room_family.svg' }
];

function $(sel){return document.querySelector(sel)}
function $all(sel){return Array.from(document.querySelectorAll(sel))}

// Render rooms on rooms.html with images and better layout
function renderRooms(){
  const grid = $('#rooms-grid');
  if(!grid) return;
  grid.innerHTML = '';
  ROOMS.forEach(r=>{
    const div = document.createElement('div');
    div.className = 'room-card card';
    div.innerHTML = `<img class="room-image" src="${r.img}" alt="${r.name}" />
      <div class="card-body">
        <div style="display:flex;align-items:center;justify-content:space-between">
          <div>
            <h4 style="margin:0">${r.name}</h4>
            <div class="meta">${r.desc}</div>
          </div>
          <div style="text-align:right">
            <div class="price">₹${r.price}</div>
            <div class="small">Capacity: ${r.pax}</div>
          </div>
        </div>
        <div class="room-row">
          <button class="btn book-btn" data-id="${r.id}" data-name="${r.name}">Book Now</button>
          <button class="btn outline" style="margin-left:0.5rem" onclick="alert('More photos and details will be added soon')">Details</button>
        </div>
      </div>`;
    grid.appendChild(div);
  });
  // attach listeners
  $all('.book-btn').forEach(b=>{
    b.addEventListener('click', e=>{
      openBookingModal(b.dataset.id, b.dataset.name);
    });
  });
}

// Booking modal logic (same as before)
function openBookingModal(id, name){
  const modal = $('#booking-modal');
  if(!modal) return;
  modal.classList.remove('hidden');
  $('#room-name').value = `${name} (${id})`;
  $('#guest-name').focus();
}
function closeBookingModal(){
  const modal = $('#booking-modal');
  if(!modal) return;
  modal.classList.add('hidden');
  $('#booking-form').reset();
}

document.addEventListener('click', e=>{
  if(e.target && e.target.id === 'close-modal') closeBookingModal();
});

// Handle booking form submit
document.addEventListener('submit', e=>{
  if(e.target && e.target.id === 'booking-form'){
    e.preventDefault();
    const room = $('#room-name').value;
    const name = $('#guest-name').value.trim();
    const checkin = $('#checkin').value;
    const checkout = $('#checkout').value;
    if(!name || !checkin || !checkout){ alert('Please fill all fields'); return; }
    const bookings = JSON.parse(localStorage.getItem('ss_bookings') || '[]');
    bookings.push({ id: 'B' + Date.now(), room, name, checkin, checkout, createdAt: new Date().toISOString() });
    localStorage.setItem('ss_bookings', JSON.stringify(bookings));
    // show nice confirmation
    const conf = document.createElement('div');
    conf.textContent = 'Booking confirmed — check Admin for details';
    conf.style.position = 'fixed';
    conf.style.right = '20px';
    conf.style.bottom = '20px';
    conf.style.background = '#10b981';
    conf.style.color = '#fff';
    conf.style.padding = '0.6rem 1rem';
    conf.style.borderRadius = '8px';
    conf.style.boxShadow = '0 10px 30px rgba(2,6,23,0.12)';
    document.body.appendChild(conf);
    setTimeout(()=> conf.remove(), 3000);
    closeBookingModal();
    if(typeof renderBookings === 'function') renderBookings();
  }
});

// Admin bookings rendering (in admin.html)
function renderBookings(){
  const el = $('#bookings-list');
  if(!el) return;
  const bookings = JSON.parse(localStorage.getItem('ss_bookings') || '[]').reverse();
  if(bookings.length === 0){
    el.innerHTML = '<div class="card">No bookings yet.</div>';
    return;
  }
  el.innerHTML = '';
  bookings.forEach(b=>{
    const node = document.createElement('div');
    node.className = 'booking-item';
    node.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between">
      <div>
        <div><strong>${b.name}</strong></div>
        <div class="small">${b.room}</div>
      </div>
      <div style="text-align:right">
        <div class="small">Check-in: ${b.checkin}</div>
        <div class="small">Check-out: ${b.checkout}</div>
        <div class="small">Booked on: ${new Date(b.createdAt).toLocaleString()}</div>
      </div>
    </div>`;
    el.appendChild(node);
  });
}

// Clear storage (admin)
document.addEventListener('click', e=>{
  if(e.target && e.target.id === 'clear-storage'){
    if(confirm('Delete all bookings? This cannot be undone.')){
      localStorage.removeItem('ss_bookings');
      renderBookings();
    }
  }
});

// Initialize pages
document.addEventListener('DOMContentLoaded', ()=>{
  renderRooms();
  renderBookings && renderBookings();
});
