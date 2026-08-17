/**
 * VASUNDHARA DENTAL / TOOTH ELEMENTS — INTERACTIVE CLIENT ENGINE
 * Luxury Healthcare • Smooth Micro-Interactions • Frictionless Booking
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initStickyHeader();
  initMobileNav();
  initNumberCounters();
  initBeforeAfterSlider();
  initClinicTour();
  initTreatmentModals();
  initTestimonialsCarousel();
  initFaqAccordion();
  initBookingForms();
  initGlobalModals();
});

/* --------------------------------------------------------------------------
   1. SCROLL PROGRESS & STICKY HEADER
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + '%';
  }, { passive: true });
}

function initStickyHeader() {
  const header = document.querySelector('.header-wrapper');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  }, { passive: true });
}

/* --------------------------------------------------------------------------
   2. MOBILE NAVIGATION & DRAWER
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-drawer-close');

  if (!toggleBtn || !drawer) return;

  const toggleDrawer = (open) => {
    const isOpen = open !== undefined ? open : !drawer.classList.contains('open');
    drawer.classList.toggle('open', isOpen);
    toggleBtn.classList.toggle('open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', () => toggleDrawer());

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => toggleDrawer(false));
  });
}

/* --------------------------------------------------------------------------
   3. ANIMATED NUMBER COUNTERS
   -------------------------------------------------------------------------- */
function initNumberCounters() {
  const counters = document.querySelectorAll('.counter-target');
  if (!counters.length) return;

  let animated = false;

  const animateCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 1800; // ms
      const startTime = performance.now();

      const updateCount = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quad
        const easeOut = 1 - (1 - progress) * (1 - progress);
        const currentCount = Math.floor(easeOut * target);

        counter.textContent = currentCount;

        if (progress < 1) {
          requestAnimationFrame(updateCount);
        } else {
          counter.textContent = target;
        }
      };

      requestAnimationFrame(updateCount);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        animateCounters();
      }
    });
  }, { threshold: 0.25 });

  const statsSection = document.querySelector('.stats-strip') || document.querySelector('.hero-trust-bar');
  if (statsSection) {
    observer.observe(statsSection);
  }
}

/* --------------------------------------------------------------------------
   4. BEFORE & AFTER INTERACTIVE DRAGGABLE SLIDER
   -------------------------------------------------------------------------- */
function initBeforeAfterSlider() {
  const container = document.getElementById('before-after-container');
  const beforeImageWrapper = document.getElementById('comparison-before-wrapper');
  const beforeImg = document.getElementById('comparison-before-img');
  const afterImg = document.getElementById('comparison-after-img');
  const handle = document.getElementById('comparison-handle');
  const caseTabs = document.querySelectorAll('.case-tab-btn');

  if (!container || !beforeImageWrapper || !handle) return;

  let isDragging = false;

  const updateSliderPosition = (xPos) => {
    const rect = container.getBoundingClientRect();
    let position = ((xPos - rect.left) / rect.width) * 100;

    if (position < 0) position = 0;
    if (position > 100) position = 100;

    beforeImageWrapper.style.width = `${position}%`;
    handle.style.left = `${position}%`;

    // Ensure inner before-image retains fixed container width
    if (beforeImg) {
      beforeImg.style.width = `${rect.width}px`;
    }
  };

  // Resize listener to keep inner before image width sync
  window.addEventListener('resize', () => {
    const rect = container.getBoundingClientRect();
    if (beforeImg) beforeImg.style.width = `${rect.width}px`;
  });

  // Mouse Events
  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  // Touch Events
  container.addEventListener('touchstart', (e) => {
    isDragging = true;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    updateSliderPosition(e.touches[0].clientX);
  }, { passive: true });

  window.addEventListener('touchend', () => {
    isDragging = false;
  });

  // Case Studies Data
  const casesData = {
    'veneers': {
      before: 'assets/images/teeth_case1_before.jpg',
      after: 'assets/images/teeth_case1_after.jpg',
      title: 'Porcelain Veneers & Midline Diastema Closure',
      details: 'Minimally prepared ultra-thin ceramic veneers for aesthetic harmony.'
    },
    'alignment': {
      before: 'assets/images/teeth_case1_before.jpg',
      after: 'assets/images/teeth_case1_after.jpg',
      title: 'Clear Aligner Orthodontic Realignment',
      details: '9-month discreet aligner journey correcting anterior crowding.'
    },
    'restoration': {
      before: 'assets/images/teeth_case1_before.jpg',
      after: 'assets/images/teeth_case1_after.jpg',
      title: 'Biomimetic Anterior Restoration',
      details: 'Micro-layered composite restoration replicating natural tooth translucency.'
    }
  };

  caseTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      caseTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const caseKey = tab.getAttribute('data-case');
      const data = casesData[caseKey];

      if (data && beforeImg && afterImg) {
        beforeImg.src = data.before;
        afterImg.src = data.after;

        const titleElem = document.getElementById('case-study-title');
        const descElem = document.getElementById('case-study-desc');
        if (titleElem) titleElem.textContent = data.title;
        if (descElem) descElem.textContent = data.details;
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. CLINIC TOUR GALLERY & LIGHTBOX
   -------------------------------------------------------------------------- */
function initClinicTour() {
  const tabs = document.querySelectorAll('.tour-tab-btn');
  const thumbs = document.querySelectorAll('.tour-thumb');
  const mainImage = document.getElementById('tour-main-img');
  const tourTitle = document.getElementById('tour-room-title');
  const tourDesc = document.getElementById('tour-room-desc');
  const lightboxBtn = document.getElementById('tour-zoom-btn');
  const lightboxModal = document.getElementById('gallery-lightbox');
  const lightboxImg = document.getElementById('lightbox-display-img');
  const lightboxClose = document.getElementById('lightbox-close-btn');

  const tourData = {
    'reception': {
      image: 'assets/images/clinic_reception.jpg',
      title: 'Boutique Reception & Welcome Lounge',
      desc: 'Warm ivory architectural arches, travertine counter, and calming emerald hospitality ambiance.'
    },
    'consultation': {
      image: 'assets/images/clinic_consult.jpg',
      title: 'Private Consultation Suite',
      desc: 'Digital 3D smile visualization screens and unhurried clinical discussions with our specialists.'
    },
    'treatment': {
      image: 'assets/images/hero_clinic_suite.jpg',
      title: 'State-of-the-Art Treatment Operatory',
      desc: 'Ergonomic ultra-plush leather seating, peaceful garden views, and pinpoint surgical illumination.'
    },
    'lounge': {
      image: 'assets/images/clinic_lounge.jpg',
      title: 'Patient Comfort & Recovery Lounge',
      desc: 'Herbal tea bar, soft acoustic architecture, and tranquil seating for post-treatment relaxation.'
    },
    'sterilization': {
      image: 'assets/images/clinic_sterilisation.jpg',
      title: 'Class-B Multi-Stage Sterilization Lab',
      desc: 'Hospital-grade autoclaves and multi-barrier protocols ensuring absolute patient safety.'
    }
  };

  const updateTour = (key) => {
    const item = tourData[key];
    if (!item) return;

    if (mainImage) {
      mainImage.style.opacity = '0.4';
      setTimeout(() => {
        mainImage.src = item.image;
        mainImage.style.opacity = '1';
      }, 150);
    }
    if (tourTitle) tourTitle.textContent = item.title;
    if (tourDesc) tourDesc.textContent = item.desc;

    // Update active tab and thumb
    tabs.forEach(t => t.classList.toggle('active', t.getAttribute('data-tour') === key));
    thumbs.forEach(th => th.classList.toggle('active', th.getAttribute('data-tour') === key));
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-tour');
      updateTour(key);
    });
  });

  thumbs.forEach(thumb => {
    thumb.addEventListener('click', () => {
      const key = thumb.getAttribute('data-tour');
      updateTour(key);
    });
  });

  // Lightbox handlers
  if (lightboxBtn && lightboxModal && lightboxImg) {
    lightboxBtn.addEventListener('click', () => {
      lightboxImg.src = mainImage.src;
      lightboxModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener('click', () => {
      lightboxModal.classList.remove('open');
      document.body.style.overflow = '';
    });

    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) {
        lightboxModal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }
}

/* --------------------------------------------------------------------------
   6. TREATMENT DETAILS MODAL DRAWER
   -------------------------------------------------------------------------- */
const treatmentsDatabase = {
  'rct': {
    title: 'Single Visit Root Canal Treatment',
    category: 'Endodontics & Tooth Preservation',
    doctor: 'Dr. Ishitha (MDS - Conservative & Endodontics)',
    duration: '45 - 60 Minutes',
    summary: 'Save your natural tooth with painless rotary endodontics and high-precision digital apex locators in a single relaxed sitting.',
    highlights: [
      'Digital 3D apical canal mapping',
      'Minimally invasive rotary nickel-titanium instruments',
      'Advanced bioceramic hermetic sealing',
      'Zero pain under profound local micro-anesthesia'
    ],
    idealFor: 'Deep dental decay, throbbing toothache, nerve inflammation, or fractured crown.'
  },
  'cleaning': {
    title: 'Teeth Cleaning & Air-Polishing',
    category: 'Preventive Care & Periodontics',
    doctor: 'Clinical Hygiene Team',
    duration: '30 - 45 Minutes',
    summary: 'Gentle ultrasonic tartar removal combined with fine airflow polishing for squeaky-clean, stain-free enamel and healthy pink gums.',
    highlights: [
      'Non-abrasive piezoelectric ultrasonic scaling',
      'Air-flow stain polishing for coffee/tea discoloration',
      'Periodontal pocket assessment & remineralization',
      'Personalized home-care brushing coaching'
    ],
    idealFor: 'Routine 6-month checkups, bleeding gums, bad breath, or surface staining.'
  },
  'implants': {
    title: 'Dental Implants & 3D Guided Surgery',
    category: 'Implantology & Prosthodontics',
    doctor: 'Implant Specialist Team',
    duration: '1 - 2 Visits + Healing Period',
    summary: 'Permanent titanium/zirconia root replacements that look, feel, and function exactly like your original natural teeth.',
    highlights: [
      '3D CBCT digital treatment planning',
      'Computer-guided flapless precision placement',
      'High-grade biocompatible medical titanium',
      'Lifelong durability with natural biting strength'
    ],
    idealFor: 'Single missing tooth, multiple missing teeth, or stabilizing loose dentures.'
  },
  'aligners': {
    title: 'Braces & Clear Aligners',
    category: 'Orthodontics & Dentofacial Orthopedics',
    doctor: 'Dr. Abhiram (MDS - Orthodontics)',
    duration: '6 - 18 Months',
    summary: 'Straighten crooked, rotated, or gapped teeth invisibly with custom clear aligners or low-profile ceramic self-ligating brackets.',
    highlights: [
      '3D digital simulation showing final smile before starting',
      'Removable, transparent, virtually invisible trays',
      'No dietary restrictions or metal wires',
      'Gentle tooth movement monitored by orthodontic specialist'
    ],
    idealFor: 'Teeth crowding, gaps, overbites, underbites, and adult smile alignment.'
  },
  'kids': {
    title: 'Pediatric Dentistry (Kids Care)',
    category: 'Preventive & Pediatric Care',
    doctor: 'Pediatric Dental Team',
    duration: '30 Minutes',
    summary: 'Warm, fun, and fear-free dental visits designed to build lifelong oral health habits and positive dental experiences for children.',
    highlights: [
      'Fluoride varnish treatments & cavity prevention',
      'Painless dental fillings & tooth-colored crowns',
      'Preventive pit and fissure sealants',
      'Calming, playful, patient-first approach'
    ],
    idealFor: 'Children aged 1 to 16 for routine checkups, cavities, or early orthodontic checks.'
  },
  'extraction': {
    title: 'Atraumatic Extraction & Wisdom Teeth',
    category: 'Oral Surgery',
    doctor: 'Surgical Specialist Team',
    duration: '30 - 45 Minutes',
    summary: 'Gentle, minimally invasive tooth removal focusing on socket preservation and rapid, comfortable healing.',
    highlights: [
      'Atraumatic bone-preserving techniques',
      'Impacted wisdom tooth management',
      'PRF / PRF platelet-rich fibrin healing acceleration',
      'Comprehensive post-operative recovery package'
    ],
    idealFor: 'Severely damaged teeth, impacted third molars, or orthodontic extractions.'
  },
  'biomimetic': {
    title: 'Biomimetic Restorative Dentistry',
    category: 'Advanced Restorative Dentistry',
    doctor: 'Dr. Ishitha (MDS)',
    duration: '45 Minutes',
    summary: 'Restoring teeth by mimicking nature. Advanced adhesive bonding techniques that preserve up to 80% more natural tooth structure than traditional crowns.',
    highlights: [
      'Stress-reduced direct composite stratification',
      'Bio-compatible ceramic inlays and onlays',
      'Eliminates need for unnecessary aggressive crown prep',
      'Superior fracture resistance and natural aesthetics'
    ],
    idealFor: 'Large cavities, fractured cusps, worn teeth, and replacement of old silver amalgams.'
  },
  'crowns': {
    title: 'Aesthetic Crowns & Bridges',
    category: 'Prosthodontics',
    doctor: 'Restorative Team',
    duration: '2 Appointments',
    summary: 'High-translucency Zirconia and E-max lithium disilicate crowns handcrafted to match the exact shade, texture, and light reflection of your natural teeth.',
    highlights: [
      'Metal-free bio-inert ceramic materials',
      'Digital intraoral optical scanning (no gooey paste)',
      'Sub-millimeter precision margin fit',
      'Unmatched durability and lifelike translucency'
    ],
    idealFor: 'Post-root-canal tooth protection, broken teeth, or replacing missing teeth via bridges.'
  },
  'pulp': {
    title: 'Pulp Regenerative Therapies',
    category: 'Biological Endodontics',
    doctor: 'Dr. Ishitha (MDS)',
    duration: '45 - 60 Minutes',
    summary: 'Cutting-edge biological therapies aimed at revitalizing damaged dental pulp in immature and adult teeth, keeping the tooth vital and alive.',
    highlights: [
      'Direct and indirect pulp capping with MTA / Biodentine',
      'Stimulation of natural secondary dentin formation',
      'Preserves vital blood supply and nerve sensation',
      'Minimally invasive alternative to conventional full root canals'
    ],
    idealFor: 'Deep cavities close to the nerve, exposed dental pulp, and young permanent teeth.'
  },
  'smile': {
    title: 'Digital Smile Designing & Veneers',
    category: 'Cosmetic & Aesthetic Dentistry',
    doctor: 'Dr. Ishitha & Dr. Abhiram',
    duration: '2 - 3 Visits',
    summary: 'A bespoke facial-driven smile transformation incorporating digital facial analysis, custom ceramic veneers, and proportion planning.',
    highlights: [
      '2D/3D digital smile simulation before any procedure',
      'Handcrafted ultra-thin porcelain veneers',
      'Facial symmetry and lip-line harmony analysis',
      'Natural, radiant, non-artificial aesthetic outcomes'
    ],
    idealFor: 'Gapped teeth, permanent tetracycline stains, chipped teeth, and complete smile makeovers.'
  }
};

function initTreatmentModals() {
  const exploreBtns = document.querySelectorAll('.explore-treatment-btn');
  const modal = document.getElementById('treatment-detail-modal');
  const closeBtn = document.getElementById('treatment-modal-close');
  const bookForTreatmentBtn = document.getElementById('modal-book-this-treatment');

  if (!modal) return;

  const openTreatment = (id) => {
    const data = treatmentsDatabase[id];
    if (!data) return;

    document.getElementById('modal-treatment-category').textContent = data.category;
    document.getElementById('modal-treatment-title').textContent = data.title;
    document.getElementById('modal-treatment-doctor').textContent = data.doctor;
    document.getElementById('modal-treatment-duration').textContent = data.duration;
    document.getElementById('modal-treatment-summary').textContent = data.summary;
    document.getElementById('modal-treatment-ideal').textContent = data.idealFor;

    const listContainer = document.getElementById('modal-treatment-highlights');
    if (listContainer) {
      listContainer.innerHTML = data.highlights.map(h => `
        <li style="display: flex; align-items: center; gap: 8px; font-size: 0.9rem; color: var(--charcoal-700); margin-bottom: 6px;">
          <span style="color: var(--emerald-900); font-weight: bold;">✓</span> ${h}
        </li>
      `).join('');
    }

    if (bookForTreatmentBtn) {
      bookForTreatmentBtn.onclick = () => {
        modal.classList.remove('open');
        openBookingModal(data.title);
      };
    }

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  exploreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const id = btn.getAttribute('data-treatment-id');
      openTreatment(id);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* --------------------------------------------------------------------------
   7. TESTIMONIALS CAROUSEL
   -------------------------------------------------------------------------- */
function initTestimonialsCarousel() {
  const track = document.querySelector('.reviews-carousel-track');
  const prevBtn = document.getElementById('reviews-prev');
  const nextBtn = document.getElementById('reviews-next');
  const cards = document.querySelectorAll('.review-card');

  if (!track || !cards.length) return;

  let currentIndex = 0;

  const updateCarousel = () => {
    const cardWidth = cards[0].offsetWidth + 24; // including gap
    track.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  };

  const getVisibleCards = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1080) return 2;
    return 3;
  };

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      const maxIndex = cards.length - getVisibleCards();
      if (currentIndex < maxIndex) {
        currentIndex++;
      } else {
        currentIndex = 0;
      }
      updateCarousel();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      const maxIndex = cards.length - getVisibleCards();
      if (currentIndex > 0) {
        currentIndex--;
      } else {
        currentIndex = maxIndex;
      }
      updateCarousel();
    });
  }

  window.addEventListener('resize', updateCarousel);
}

/* --------------------------------------------------------------------------
   8. FAQ ACCORDION & LIVE SEARCH
   -------------------------------------------------------------------------- */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  const searchInput = document.getElementById('faq-search-input');

  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // Close others
        faqItems.forEach(other => other.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const query = e.target.value.toLowerCase().trim();
      faqItems.forEach(item => {
        const question = item.querySelector('.faq-trigger span').textContent.toLowerCase();
        const answer = item.querySelector('.faq-content-drawer p').textContent.toLowerCase();
        if (question.includes(query) || answer.includes(query)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }
}

/* --------------------------------------------------------------------------
   9. INTERACTIVE APPOINTMENT BOOKING ENGINE
   -------------------------------------------------------------------------- */
function initBookingForms() {
  const forms = [
    document.getElementById('embedded-booking-form'),
    document.getElementById('modal-booking-form')
  ].filter(Boolean);

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('[name="full_name"]')?.value || '';
      const phone = form.querySelector('[name="phone"]')?.value || '';
      const email = form.querySelector('[name="email"]')?.value || '';
      const date = form.querySelector('[name="preferred_date"]')?.value || '';
      const time = form.querySelector('[name="preferred_time"]')?.value || '';
      const treatment = form.querySelector('[name="treatment"]')?.value || '';
      const doctor = form.querySelector('[name="doctor"]')?.value || 'First Available Specialist';
      const notes = form.querySelector('[name="notes"]')?.value || '';

      if (!name || !phone || !date) {
        showToast('Please fill in your name, phone number, and preferred date.', 'error');
        return;
      }

      // Generate WhatsApp Direct Pre-filled message
      const clinicPhone = '919000679898';
      const message = `Hello Tooth Elements / Vasundhara Dental,\nI would like to book an appointment:\n\n• Name: ${name}\n• Phone: ${phone}\n• Email: ${email || 'N/A'}\n• Preferred Date: ${date}\n• Preferred Time: ${time}\n• Treatment / Concern: ${treatment}\n• Preferred Doctor: ${doctor}\n• Notes: ${notes || 'None'}\n\nPlease confirm my slot. Thank you!`;

      const whatsappUrl = `https://wa.me/${clinicPhone}?text=${encodeURIComponent(message)}`;

      // Show success state
      const formContainer = form.parentElement;
      const successBox = formContainer.querySelector('.booking-success-message');
      
      if (successBox) {
        form.style.display = 'none';
        successBox.style.display = 'block';
        const waBtn = successBox.querySelector('.btn-whatsapp-continue');
        if (waBtn) {
          waBtn.href = whatsappUrl;
        }
      }

      showToast('Appointment request received! You can now continue on WhatsApp.', 'success');

      // Auto redirect to WhatsApp after 2 seconds
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1800);
    });
  });
}

/* --------------------------------------------------------------------------
   10. GLOBAL APPOINTMENT MODAL
   -------------------------------------------------------------------------- */
function initGlobalModals() {
  const modal = document.getElementById('global-appointment-modal');
  const openTriggers = document.querySelectorAll('.open-appointment-modal-btn');
  const closeBtn = document.getElementById('appointment-modal-close');

  if (!modal) return;

  window.openBookingModal = (treatmentName = '', doctorName = '') => {
    if (treatmentName) {
      const treatmentSelect = modal.querySelector('[name="treatment"]');
      if (treatmentSelect) {
        // Try to match option
        for (let i = 0; i < treatmentSelect.options.length; i++) {
          if (treatmentSelect.options[i].text.toLowerCase().includes(treatmentName.toLowerCase())) {
            treatmentSelect.selectedIndex = i;
            break;
          }
        }
      }
    }
    if (doctorName) {
      const docSelect = modal.querySelector('[name="doctor"]');
      if (docSelect) {
        for (let i = 0; i < docSelect.options.length; i++) {
          if (docSelect.options[i].text.toLowerCase().includes(doctorName.toLowerCase())) {
            docSelect.selectedIndex = i;
            break;
          }
        }
      }
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  openTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const treatment = btn.getAttribute('data-treatment') || '';
      const doctor = btn.getAttribute('data-doctor') || '';
      openBookingModal(treatment, doctor);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }
  });
}

/* --------------------------------------------------------------------------
   11. TOAST NOTIFICATION UTILITY
   -------------------------------------------------------------------------- */
function showToast(message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerHTML = `
    <span>${type === 'success' ? '✓' : 'ℹ'}</span>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
