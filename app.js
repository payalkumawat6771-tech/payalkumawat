// app.js - Luxury 4BHK House Sale Script

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHeader();
  initMobileMenu();
  initScrollSpy();
  initGallery();
  initFloorPlan();
  initLocationTabs();
  initCalculator();
  initTestimonials();
  initContactForm();
  initModals();
});

// ==========================================
// 1. Theme Management (Light/Dark Mode)
// ==========================================
function initTheme() {
  const themeToggleBtn = document.getElementById('theme-toggle');
  const currentTheme = localStorage.getItem('theme') || 'light';

  // Apply initial theme
  document.documentElement.setAttribute('data-theme', currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    showToast(`Switched to ${newTheme} mode`, 'info');
  });
}

// ==========================================
// 2. Header & Sticky Effect
// ==========================================
function initHeader() {
  const header = document.querySelector('header');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// ==========================================
// 3. Mobile Menu Toggle
// ==========================================
function initMobileMenu() {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const links = document.querySelectorAll('.nav-links a');

  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close menu when a link is clicked
  links.forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });
}

// ==========================================
// 4. Scroll Spy (Active Navigation)
// ==========================================
function initScrollSpy() {
  const sections = document.querySelectorAll('section, hero');
  const navLinks = document.querySelectorAll('.nav-links a');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the center
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

// ==========================================
// 5. Interior Gallery & Lightbox
// ==========================================
const galleryData = [
  { id: 1, category: 'living', title: 'Grand Living Room', desc: 'Double-height ceiling with premium Italian marble flooring.', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80' },
  { id: 2, category: 'bedroom', title: 'Master Suite Bedroom', desc: 'Spacious master bedroom with walks-in wardrobe and wooden styling.', img: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80' },
  { id: 3, category: 'kitchen', title: 'State-of-Art Modular Kitchen', desc: 'Fitted with premium high-end appliances and quartz countertop.', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
  { id: 4, category: 'bathroom', title: 'Designer Bathroom', desc: 'Walk-in rain shower, premium vanity, and elegant Kohler fixtures.', img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80' },
  { id: 5, category: 'dining', title: 'Elegant Dining Area', desc: 'Perfect setting for warm family dinners directly connected to kitchen.', img: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=1200&q=80' },
  { id: 6, category: 'balcony', title: 'Private Deck Deck', desc: 'Stunning sunset views with glass railing and composite deck flooring.', img: 'https://images.unsplash.com/photo-1533779281900-a5efed1a660a?auto=format&fit=crop&w=1200&q=80' },
  { id: 7, category: 'garden', title: 'Landscaped Garden & Pool', desc: 'Beautiful green lawns, outdoor deck, and customized warm lighting.', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80' },
  { id: 8, category: 'bedroom', title: 'Guest Bedroom', desc: 'Cozy and elegant design with attached bathroom and large window.', img: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80' }
];

let activeLightboxIndex = 0;
let currentZoom = 1;

function initGallery() {
  const filterContainer = document.querySelector('.gallery-filter');
  const galleryGrid = document.querySelector('.gallery-grid');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-arrow-left');
  const nextBtn = lightbox.querySelector('.lightbox-arrow-right');
  const zoomInBtn = document.getElementById('zoom-in');
  const zoomOutBtn = document.getElementById('zoom-out');
  const zoomLevelDisplay = document.getElementById('zoom-level');

  // Render initial gallery grid
  renderGallery('all');

  // Filter functionality
  filterContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      // Toggle active classes
      document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
      e.target.classList.add('active');

      const filterValue = e.target.getAttribute('data-filter');
      renderGallery(filterValue);
    }
  });

  function renderGallery(filter) {
    galleryGrid.innerHTML = '';
    const filteredData = filter === 'all' ? galleryData : galleryData.filter(item => item.category === filter);
    
    filteredData.forEach((item, index) => {
      const actualIndex = galleryData.findIndex(g => g.id === item.id);
      
      const galleryItem = document.createElement('div');
      galleryItem.classList.add('gallery-item');
      galleryItem.setAttribute('data-id', item.id);
      galleryItem.innerHTML = `
        <img src="${item.img}" alt="${item.title}" loading="lazy">
        <div class="gallery-overlay">
          <div class="gallery-info">
            <p>${item.category}</p>
            <h5>${item.title}</h5>
          </div>
        </div>
        <div class="zoom-badge">
          <svg viewBox="0 0 24 24"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>
        </div>
      `;

      galleryItem.addEventListener('click', () => {
        openLightbox(actualIndex);
      });

      galleryGrid.appendChild(galleryItem);
    });
  }

  // Lightbox Handlers
  function openLightbox(index) {
    activeLightboxIndex = index;
    currentZoom = 1;
    updateLightboxImage();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  function updateLightboxImage() {
    const item = galleryData[activeLightboxIndex];
    lightboxImg.src = item.img;
    lightboxCaption.textContent = `${item.title} - ${item.desc}`;
    resetZoom();
  }

  function showNextImage() {
    activeLightboxIndex = (activeLightboxIndex + 1) % galleryData.length;
    updateLightboxImage();
  }

  function showPrevImage() {
    activeLightboxIndex = (activeLightboxIndex - 1 + galleryData.length) % galleryData.length;
    updateLightboxImage();
  }

  // Zoom Operations
  function adjustZoom(amount) {
    currentZoom = Math.min(Math.max(currentZoom + amount, 1), 3);
    lightboxImg.style.transform = `scale(${currentZoom})`;
    zoomLevelDisplay.textContent = `${Math.round(currentZoom * 100)}%`;
  }

  function resetZoom() {
    currentZoom = 1;
    lightboxImg.style.transform = 'scale(1)';
    zoomLevelDisplay.textContent = '100%';
  }

  // Event Listeners for Lightbox Controls
  closeBtn.addEventListener('click', closeLightbox);
  nextBtn.addEventListener('click', showNextImage);
  prevBtn.addEventListener('click', showPrevImage);

  zoomInBtn.addEventListener('click', () => adjustZoom(0.25));
  zoomOutBtn.addEventListener('click', () => adjustZoom(-0.25));

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNextImage();
    if (e.key === 'ArrowLeft') showPrevImage();
    if (e.key === '=' || e.key === '+') adjustZoom(0.25);
    if (e.key === '-') adjustZoom(-0.25);
  });

  // Close when clicking outside image
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
      closeLightbox();
    }
  });
}

// ==========================================
// 6. Interactive Floor Plan
// ==========================================
const roomDetails = {
  living: {
    title: 'Spacious Living Room',
    dimension: '22\'0" x 16\'6"',
    desc: 'The center of the house featuring a double-height design, expansive floor-to-ceiling double-glazed windows, premium Italian marble floor slabs, customized designer partitions, and dedicated smart home control panel layout.',
    features: ['Double Height Ceiling', 'Italian Marble Slab', 'Large Glass Facade', 'Ambient LED Channels']
  },
  kitchen: {
    title: 'Modular Kitchen & Dining',
    dimension: '14\'0" x 12\'0"',
    desc: 'Modern state-of-the-art layout designed for gourmet chefs. Outfitted with bespoke Hafele hardware, quartz countertops, a central breakfast island, built-in dual ovens, induction hob, and integrated smoke sensors.',
    features: ['Central Breakfast Island', 'Quartz Countertops', 'Hafele Fittings', 'Built-in Appliances']
  },
  master: {
    title: 'Master Bedroom (Suite)',
    dimension: '18\'0" x 14\'0"',
    desc: 'An opulent private retreat featuring solid teak wood floors, a spacious walk-in wardrobe cabinet system, sound-dampening acoustic panelling, and a large private balcony overlooking the landscaping.',
    features: ['Teak Wood Floors', 'Walk-in Wardrobe', 'Acoustic Soundproofing', 'Private Balcony Access']
  },
  bedroom2: {
    title: 'Premium Bedroom 2',
    dimension: '15\'0" x 12\'0"',
    desc: 'A gorgeous bedroom situated on the upper floor with panoramic views. Features a built-in wardrobe, integrated false ceiling cove lights, smart temperature sensor, and direct access to attached premium washroom.',
    features: ['En-suite Bathroom', 'Panoramic Window View', 'In-built Wardrobes', 'False Ceiling Design']
  },
  terrace: {
    title: 'Sky Terrace & Deck',
    dimension: '28\'0" x 18\'0"',
    desc: 'The crown jewel of the house. Complete with weather-resistant composite timber deck boards, a built-in stone fireplace pit, ambient landscape planter lights, and provisions for a modular open bar setup.',
    features: ['Timber Composite Decking', 'Built-in Fire Pit', 'Landscape Illumination', 'Bar counter setup']
  }
};

function initFloorPlan() {
  const rooms = document.querySelectorAll('.floor-room');
  const detailsTitle = document.getElementById('room-title');
  const detailsDim = document.getElementById('room-dim');
  const detailsDesc = document.getElementById('room-desc');
  const detailsFeatures = document.getElementById('room-features');
  const downloadBtn = document.getElementById('download-floor-plan');

  rooms.forEach(room => {
    room.addEventListener('click', () => {
      const roomId = room.getAttribute('data-room');
      
      // Update active states
      rooms.forEach(r => r.classList.remove('active'));
      room.classList.add('active');

      // Update Info Cards
      const data = roomDetails[roomId];
      if (data) {
        detailsTitle.textContent = data.title;
        detailsDim.textContent = data.dimension;
        detailsDesc.textContent = data.desc;
        
        // Render features
        detailsFeatures.innerHTML = '';
        data.features.forEach(feature => {
          const li = document.createElement('div');
          li.classList.add('room-feature-item');
          li.innerHTML = `
            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
            <span>${feature}</span>
          `;
          detailsFeatures.appendChild(li);
        });
      }
    });
  });

  // Simulated floor plan PDF download
  downloadBtn.addEventListener('click', () => {
    downloadBtn.textContent = 'Generating PDF...';
    setTimeout(() => {
      downloadBtn.textContent = 'Download Complete!';
      showToast('Floor plan schematic downloaded successfully!', 'success');
      
      // Create a mock download action
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(roomDetails, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "luxury_4bhk_floorplan_details.json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();

      setTimeout(() => {
        downloadBtn.innerHTML = `
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style="margin-right: 8px;"><path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
          Download Floor Plan PDF
        `;
      }, 2000);
    }, 1500);
  });
}

// ==========================================
// 7. Location Category Tabs
// ==========================================
const landmarkData = {
  schools: [
    { name: 'Royal Oak International School', dist: '1.2 km', time: '4 mins drive / 12 mins walk', rating: '4.8★ CBSE Affiliated' },
    { name: 'Harrow Global Academy', dist: '2.5 km', time: '8 mins drive / 25 mins walk', rating: '4.9★ IB Curriculum' },
    { name: 'Stanford Pre-School & Daycare', dist: '0.8 km', time: '2 mins drive / 7 mins walk', rating: '4.7★ Play School' }
  ],
  hospitals: [
    { name: 'Metro Life Specialty Hospital', dist: '1.8 km', time: '5 mins drive', rating: '24/7 Emergency & ICU' },
    { name: 'Fortis Healthcare Center', dist: '3.2 km', time: '9 mins drive', rating: 'Multi-specialty Hospital' },
    { name: 'St. Jude Dental Clinic & Pharmacy', dist: '0.5 km', time: '5 mins walk', rating: 'Dental & Diagnostic Services' }
  ],
  malls: [
    { name: 'The Galleria Premium Mall', dist: '2.0 km', time: '6 mins drive / 18 mins walk', rating: 'Luxury brands, Multiplex & Dining' },
    { name: 'Prestige Central Hypermarket', dist: '1.0 km', time: '3 mins drive / 10 mins walk', rating: 'Groceries, Cafes & Lifestyle' }
  ],
  parks: [
    { name: 'Grand Central Botanical Garden', dist: '0.3 km', time: '3 mins walk', rating: 'Jogging tracks, Lake & Kids Play' },
    { name: 'Eco-Heritage Sports Park', dist: '1.5 km', time: '5 mins drive / 14 mins walk', rating: 'Tennis courts & football turf' }
  ],
  transport: [
    { name: 'Green Line Metro Station', dist: '0.9 km', time: '3 mins drive / 9 mins walk', rating: 'Direct link to Business District' },
    { name: 'National Highway Highway Interchange', dist: '3.5 km', time: '8 mins drive', rating: 'Easy arterial road access' },
    { name: 'Sector 5 Primary Bus Terminal', dist: '0.4 km', time: '4 mins walk', rating: 'Intercity bus lines' }
  ]
};

function initLocationTabs() {
  const tabs = document.querySelectorAll('.landmark-tab-btn');
  const landmarkList = document.querySelector('.landmark-list');

  // Render initial tab data
  renderLandmarks('schools');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.getAttribute('data-cat');
      renderLandmarks(category);
    });
  });

  function renderLandmarks(category) {
    landmarkList.innerHTML = '';
    const items = landmarkData[category];
    
    // Choose appropriate icon
    let svgIcon = '';
    if (category === 'schools') svgIcon = '<path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5.49 12.03L12 15.58l6.51-3.55c-.38-.72-1.28-1.33-2.51-1.8L12 12.44 8 10.23c-1.23.47-2.13 1.08-2.51 1.8z"/>';
    else if (category === 'hospitals') svgIcon = '<path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z"/>';
    else if (category === 'malls') svgIcon = '<path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-8 12c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>';
    else if (category === 'parks') svgIcon = '<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>';
    else if (category === 'transport') svgIcon = '<path d="M12 2c-4.42 0-8 3.58-8 8 0 5.25 8 12 8 12s8-6.75 8-12c0-4.42-3.58-8-8-8zm0 11c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z"/>';

    items.forEach(item => {
      const card = document.createElement('div');
      card.classList.add('landmark-item');
      card.innerHTML = `
        <div class="landmark-name-wrap">
          <div class="landmark-icon">
            <svg viewBox="0 0 24 24">${svgIcon}</svg>
          </div>
          <div>
            <div class="landmark-title">${item.name}</div>
            <div class="landmark-desc">${item.rating}</div>
          </div>
        </div>
        <div class="landmark-time-wrap">
          <span class="landmark-distance">${item.dist}</span>
          <span class="landmark-duration">${item.time}</span>
        </div>
      `;
      landmarkList.appendChild(card);
    });
  }
}

// ==========================================
// 8. EMI Loan Calculator
// ==========================================
function initCalculator() {
  const amountSlider = document.getElementById('calc-amount');
  const rateSlider = document.getElementById('calc-rate');
  const tenureSlider = document.getElementById('calc-tenure');

  const amountVal = document.getElementById('val-amount');
  const rateVal = document.getElementById('val-rate');
  const tenureVal = document.getElementById('val-tenure');

  const outputEmi = document.getElementById('res-emi');
  const outputInterest = document.getElementById('res-interest');
  const outputTotal = document.getElementById('res-total');

  function calculateEMI() {
    const P = parseFloat(amountSlider.value) * 100000; // In lakhs/USD conversion, let's treat slider value directly in dollars or custom unit. 
    // Property value: $1,250,000. Let's make slider range up to $1.25M.
    const principal = parseFloat(amountSlider.value);
    const annualRate = parseFloat(rateSlider.value);
    const tenureYears = parseFloat(tenureSlider.value);

    // Update slider UI labels
    amountVal.textContent = `$${principal.toLocaleString()}`;
    rateVal.textContent = `${annualRate}%`;
    tenureVal.textContent = `${tenureYears} Years`;

    const monthlyRate = (annualRate / 12) / 100;
    const totalMonths = tenureYears * 12;

    let emi = 0;
    if (monthlyRate === 0) {
      emi = principal / totalMonths;
    } else {
      emi = principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths) / (Math.pow(1 + monthlyRate, totalMonths) - 1);
    }

    const totalAmount = emi * totalMonths;
    const totalInterest = totalAmount - principal;

    outputEmi.textContent = `$${Math.round(emi).toLocaleString()}`;
    outputInterest.textContent = `$${Math.round(totalInterest).toLocaleString()}`;
    outputTotal.textContent = `$${Math.round(totalAmount).toLocaleString()}`;
  }

  // Bind event listeners
  amountSlider.addEventListener('input', calculateEMI);
  rateSlider.addEventListener('input', calculateEMI);
  tenureSlider.addEventListener('input', calculateEMI);

  // Initial calculation
  calculateEMI();
}

// ==========================================
// 9. Testimonials Carousel
// ==========================================
function initTestimonials() {
  const track = document.querySelector('.testimonials-track');
  const dots = document.querySelectorAll('.test-dot');
  let currentIndex = 0;
  let autoSlideTimer;

  function moveToSlide(index) {
    currentIndex = index;
    track.style.transform = `translateX(-${index * 100}%)`;
    
    // Update active dot
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === index);
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      moveToSlide(index);
      resetAutoSlide();
    });
  });

  function startAutoSlide() {
    autoSlideTimer = setInterval(() => {
      const nextIndex = (currentIndex + 1) % dots.length;
      moveToSlide(nextIndex);
    }, 6000);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
  }

  startAutoSlide();
}

// ==========================================
// 10. Inquiry / Contact Form Handler
// ==========================================
function initContactForm() {
  const contactForm = document.getElementById('property-contact-form');
  const bookForm = document.getElementById('book-visit-form');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const phone = document.getElementById('form-phone').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const msg = document.getElementById('form-msg').value.trim();

      if (!name || !phone || !email) {
        showToast('Please fill out all required fields.', 'error');
        return;
      }

      const inquiry = { name, phone, email, msg, timestamp: new Date().toISOString() };
      saveInquiry(inquiry);

      showToast('Thank you! Your inquiry has been sent.', 'success');
      contactForm.reset();
    });
  }

  if (bookForm) {
    bookForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('book-name').value.trim();
      const phone = document.getElementById('book-phone').value.trim();
      const date = document.getElementById('book-date').value;

      if (!name || !phone || !date) {
        showToast('Please fill out all booking fields.', 'error');
        return;
      }

      const booking = { name, phone, date, type: 'Site Visit', timestamp: new Date().toISOString() };
      saveInquiry(booking);

      showToast('Site visit booked! Our agent will contact you.', 'success');
      
      // Close booking modal
      const modal = document.getElementById('booking-modal');
      modal.classList.remove('active');
      document.body.style.overflow = '';
      bookForm.reset();
    });
  }

  function saveInquiry(inquiryData) {
    const existing = JSON.parse(localStorage.getItem('inquiries') || '[]');
    existing.push(inquiryData);
    localStorage.setItem('inquiries', JSON.stringify(existing));
    console.log('Saved local inquiry:', inquiryData);
  }
}

// ==========================================
// 11. Booking Modal Control
// ==========================================
function initModals() {
  const bookingModal = document.getElementById('booking-modal');
  const openBtns = document.querySelectorAll('.open-booking-modal');
  const closeBtn = bookingModal.querySelector('.modal-close');
  const backdrop = bookingModal.querySelector('.modal-backdrop');

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      bookingModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', closeModal);
}

// ==========================================
// Helper: Toast Notifications
// ==========================================
function showToast(msg, type = 'success') {
  let container = document.querySelector('.toast-container');
  
  if (!container) {
    container = document.createElement('div');
    container.classList.add('toast-container');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.classList.add('toast');
  if (type === 'success') toast.classList.add('toast-success');
  
  const icon = type === 'success' 
    ? '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>'
    : '<svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>';

  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-msg">${msg}</div>
  `;

  container.appendChild(toast);
  
  // Slide in
  setTimeout(() => toast.classList.add('active'), 50);

  // Fade out and remove
  setTimeout(() => {
    toast.classList.remove('active');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}
