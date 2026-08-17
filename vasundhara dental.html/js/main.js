/**
 * Vasundhara Dental Clinic — Core JavaScript Engine
 * Handles Navigation, Scrollspy, Counters, Sliders, Dynamic Reviews, Accordions, Form Validation, and Modals
 */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // =========================================================================
    // 1. STICKY NAVBAR & MOBILE DRAWER
    // =========================================================================
    const navbar = document.getElementById('main-navbar');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Drawer Toggle
    if (hamburgerBtn && mobileDrawer) {
        hamburgerBtn.addEventListener('click', () => {
            const isOpen = mobileDrawer.classList.contains('open');
            if (isOpen) {
                closeMobileMenu();
            } else {
                openMobileMenu();
            }
        });

        mobileNavLinks.forEach(link => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });
    }

    function openMobileMenu() {
        mobileDrawer.classList.add('open');
        hamburgerBtn.classList.add('active');
        hamburgerBtn.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        mobileDrawer.classList.remove('open');
        hamburgerBtn.classList.remove('active');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    // =========================================================================
    // 2. SCROLLSPY (Active Navigation Link Highlighter)
    // =========================================================================
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // =========================================================================
    // 3. STATS COUNT-UP ANIMATION (Intersection Observer)
    // =========================================================================
    const statElements = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    if ('IntersectionObserver' in window && statElements.length > 0) {
        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !statsAnimated) {
                    animateStats();
                    statsAnimated = true;
                    observer.disconnect();
                }
            });
        }, { threshold: 0.4 });

        const statsSection = document.getElementById('statistics-section');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }
    } else {
        animateStats();
    }

    function animateStats() {
        statElements.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'), 10);
            const duration = 2000;
            const stepTime = 20;
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            function updateCounter() {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target;
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    // =========================================================================
    // 4. CLINIC TOUR CAROUSEL
    // =========================================================================
    const tourTrack = document.getElementById('tour-track');
    const tourCards = document.querySelectorAll('.tour-card');
    const tourPrevBtn = document.getElementById('tour-prev');
    const tourNextBtn = document.getElementById('tour-next');
    const tourDots = document.querySelectorAll('#tour-dots .dot');
    let tourCurrentIndex = 0;
    const maxTourIndex = Math.max(0, tourCards.length - 3);

    function updateTourSlider(index) {
        tourCurrentIndex = Math.max(0, Math.min(index, maxTourIndex));
        if (tourTrack && window.innerWidth > 768) {
            tourTrack.style.transform = `translateX(-${tourCurrentIndex * (100 / 3 + 1.2)}%)`;
        }

        tourDots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === tourCurrentIndex);
        });
    }

    if (tourPrevBtn && tourNextBtn) {
        tourPrevBtn.addEventListener('click', () => {
            updateTourSlider(tourCurrentIndex - 1);
        });

        tourNextBtn.addEventListener('click', () => {
            updateTourSlider(tourCurrentIndex + 1);
        });

        tourDots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                const targetIdx = parseInt(e.target.getAttribute('data-index'), 10);
                updateTourSlider(targetIdx);
            });
        });
    }

    // =========================================================================
    // 5. REAL TESTIMONIALS CAROUSEL ENGINE (36 Real Reviews)
    // =========================================================================
    const reviewsTrack = document.getElementById('reviews-track');
    const reviewCards = document.querySelectorAll('.review-card');
    const reviewPrevBtn = document.getElementById('review-prev');
    const reviewNextBtn = document.getElementById('review-next');
    const reviewDotsContainer = document.getElementById('review-dots');
    const reviewsWrapper = document.getElementById('reviews-carousel-container');

    let reviewCurrentIndex = 0;
    let autoSlideTimer = null;

    function getVisibleCardsCount() {
        if (window.innerWidth > 1024) return 3;
        if (window.innerWidth > 768) return 2;
        return 1;
    }

    function getMaxReviewIndex() {
        const visible = getVisibleCardsCount();
        return Math.max(0, reviewCards.length - visible);
    }

    function renderReviewDots() {
        if (!reviewDotsContainer) return;
        reviewDotsContainer.innerHTML = '';
        const maxIdx = getMaxReviewIndex();
        const totalDots = Math.min(8, maxIdx + 1); // Render up to 8 indicator milestones

        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement('button');
            dot.className = `dot ${i === 0 ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Go to review slide ${i + 1}`);
            dot.addEventListener('click', () => {
                const targetIdx = Math.round(i * (maxIdx / (totalDots - 1 || 1)));
                updateReviewSlider(targetIdx);
            });
            reviewDotsContainer.appendChild(dot);
        }
    }

    function updateReviewSlider(index) {
        const maxIndex = getMaxReviewIndex();
        if (index > maxIndex) {
            reviewCurrentIndex = 0; // Wrap around to start
        } else if (index < 0) {
            reviewCurrentIndex = maxIndex; // Wrap around to end
        } else {
            reviewCurrentIndex = index;
        }

        const visibleCount = getVisibleCardsCount();
        const cardWidthPercent = 100 / visibleCount;
        
        if (reviewsTrack) {
            reviewsTrack.style.transform = `translateX(calc(-${reviewCurrentIndex * cardWidthPercent}% - ${reviewCurrentIndex * (24 / visibleCount)}px))`;
        }

        // Apply center-focus emphasis on desktop
        reviewCards.forEach((card, idx) => {
            card.classList.remove('center-focus');
            if (visibleCount === 3 && idx === reviewCurrentIndex + 1) {
                card.classList.add('center-focus');
            }
        });

        // Update dot states
        const dots = reviewDotsContainer ? reviewDotsContainer.querySelectorAll('.dot') : [];
        if (dots.length > 0) {
            const activeDotIdx = Math.min(
                dots.length - 1,
                Math.round(reviewCurrentIndex * ((dots.length - 1) / (maxIndex || 1)))
            );
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === activeDotIdx);
            });
        }
    }

    function startAutoSlide() {
        stopAutoSlide();
        autoSlideTimer = setInterval(() => {
            updateReviewSlider(reviewCurrentIndex + 1);
        }, 4500);
    }

    function stopAutoSlide() {
        if (autoSlideTimer) {
            clearInterval(autoSlideTimer);
            autoSlideTimer = null;
        }
    }

    if (reviewPrevBtn && reviewNextBtn) {
        reviewPrevBtn.addEventListener('click', () => {
            updateReviewSlider(reviewCurrentIndex - 1);
            startAutoSlide();
        });

        reviewNextBtn.addEventListener('click', () => {
            updateReviewSlider(reviewCurrentIndex + 1);
            startAutoSlide();
        });
    }

    if (reviewsWrapper) {
        reviewsWrapper.addEventListener('mouseenter', stopAutoSlide);
        reviewsWrapper.addEventListener('mouseleave', startAutoSlide);

        // Touch swipe gestures
        let touchStartX = 0;
        let touchEndX = 0;

        reviewsWrapper.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoSlide();
        }, { passive: true });

        reviewsWrapper.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startAutoSlide();
        }, { passive: true });

        function handleSwipe() {
            const swipeDistance = touchStartX - touchEndX;
            if (Math.abs(swipeDistance) > 45) {
                if (swipeDistance > 0) {
                    updateReviewSlider(reviewCurrentIndex + 1); // Swiped Left -> Next
                } else {
                    updateReviewSlider(reviewCurrentIndex - 1); // Swiped Right -> Prev
                }
            }
        }
    }

    window.addEventListener('resize', () => {
        renderReviewDots();
        updateReviewSlider(reviewCurrentIndex);
    });

    renderReviewDots();
    updateReviewSlider(0);
    startAutoSlide();

    // =========================================================================
    // 6. FAQ ACCORDION
    // =========================================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const trigger = item.querySelector('.faq-trigger');
        const panel = item.querySelector('.faq-panel');

        trigger.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all other accordions
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
                    otherItem.querySelector('.faq-panel').style.maxHeight = null;
                }
            });

            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                trigger.setAttribute('aria-expanded', 'true');
                panel.style.maxHeight = panel.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                trigger.setAttribute('aria-expanded', 'false');
                panel.style.maxHeight = null;
            }
        });
    });

    // =========================================================================
    // 7. APPOINTMENT FORM VALIDATION & CONFIRMATION
    // =========================================================================
    const bookingForm = document.getElementById('appointment-form');
    const bookingSuccess = document.getElementById('booking-success');
    const resetBookingBtn = document.getElementById('btn-reset-booking');

    if (bookingForm) {
        // Set default minimum date to today
        const dateInput = document.getElementById('form-date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Form inputs
            const nameInput = document.getElementById('form-name');
            const phoneInput = document.getElementById('form-phone');
            const treatmentInput = document.getElementById('form-treatment');
            const dateInput = document.getElementById('form-date');
            const timeInput = document.getElementById('form-time');

            // Validate Name
            if (!nameInput.value.trim()) {
                showError('name-error', nameInput);
                isValid = false;
            } else {
                clearError('name-error', nameInput);
            }

            // Validate Phone (digits check)
            const phoneRegex = /^[0-9]{10}$/;
            const sanitizedPhone = phoneInput.value.replace(/\D/g, '');
            if (!phoneRegex.test(sanitizedPhone)) {
                showError('phone-error', phoneInput);
                isValid = false;
            } else {
                clearError('phone-error', phoneInput);
            }

            // Validate Treatment
            if (!treatmentInput.value) {
                showError('treatment-error', treatmentInput);
                isValid = false;
            } else {
                clearError('treatment-error', treatmentInput);
            }

            // Validate Date
            if (!dateInput.value) {
                showError('date-error', dateInput);
                isValid = false;
            } else {
                clearError('date-error', dateInput);
            }

            // Validate Time
            if (!timeInput.value) {
                showError('time-error', timeInput);
                isValid = false;
            } else {
                clearError('time-error', timeInput);
            }

            if (isValid) {
                // Animate submission
                const submitBtn = bookingForm.querySelector('.btn-booking');
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>Processing Reservation...</span>';

                setTimeout(() => {
                    bookingForm.style.display = 'none';
                    bookingSuccess.style.display = 'block';
                    bookingSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    bookingForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `<span>Request Appointment</span><svg class="btn-arrow" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>`;
                }, 750);
            }
        });

        if (resetBookingBtn) {
            resetBookingBtn.addEventListener('click', () => {
                bookingSuccess.style.display = 'none';
                bookingForm.style.display = 'block';
            });
        }
    }

    function showError(errorId, inputElement) {
        const errorEl = document.getElementById(errorId);
        if (errorEl) errorEl.classList.add('visible');
        if (inputElement) inputElement.classList.add('input-error');
    }

    function clearError(errorId, inputElement) {
        const errorEl = document.getElementById(errorId);
        if (errorEl) errorEl.classList.remove('visible');
        if (inputElement) inputElement.classList.remove('input-error');
    }

    // =========================================================================
    // 8. DOCTOR PROFILE MODALS
    // =========================================================================
    const doctorModal = document.getElementById('doctor-modal');
    const modalBody = document.getElementById('modal-body-content');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const doctorButtons = document.querySelectorAll('.btn-doctor-modal');

    const doctorData = {
        sravani: {
            name: 'Dr. B. Sravani',
            credentials: 'MDS (Osmania) — Conservative Dentistry & Endodontics',
            role: 'Chief Endodontist & Smile Restoration Specialist',
            image: 'assets/images/doctor_ishitha.jpg',
            experience: '8+ Years Clinical Mastery',
            bio: 'Dr. B. Sravani is a specialist endodontist renowned for her gentle demeanor and mastery over high-magnification microscopic root canal procedures. Having completed her Master of Dental Surgery (MDS) from Osmania University, she has performed hundreds of complex single-sitting root canals, pulp regenerations, and minimally invasive aesthetic tooth restorations.',
            specialties: [
                'Single-Sitting Painless Root Canal Therapy',
                'Microscopic Endodontics & Apexification',
                'Biomimetic Ceramic Restorations',
                'Internal Bleaching & Tooth Vitality Preservation',
                'Post & Core Crown Foundations'
            ],
            philosophy: '"My goal is always to save the natural tooth whenever possible using precision optics and pain-free clinical techniques, ensuring long-term oral stability."'
        },
        ishitha: {
            name: 'Dr. B. Sravani',
            credentials: 'MDS (Osmania) — Conservative Dentistry & Endodontics',
            role: 'Chief Endodontist & Smile Restoration Specialist',
            image: 'assets/images/doctor_ishitha.jpg',
            experience: '8+ Years Clinical Mastery',
            bio: 'Dr. B. Sravani is a specialist endodontist renowned for her gentle demeanor and mastery over high-magnification microscopic root canal procedures. Having completed her Master of Dental Surgery (MDS) from Osmania University, she has performed hundreds of complex single-sitting root canals, pulp regenerations, and minimally invasive aesthetic tooth restorations.',
            specialties: [
                'Single-Sitting Painless Root Canal Therapy',
                'Microscopic Endodontics & Apexification',
                'Biomimetic Ceramic Restorations',
                'Internal Bleaching & Tooth Vitality Preservation',
                'Post & Core Crown Foundations'
            ],
            philosophy: '"My goal is always to save the natural tooth whenever possible using precision optics and pain-free clinical techniques, ensuring long-term oral stability."'
        },
        abhiram: {
            name: 'Dr. Abhiram',
            credentials: 'BDS, MDS (Orthodontics & Dentofacial Orthopedics)',
            role: 'Senior Consultant Orthodontist & Dentofacial Specialist',
            image: 'assets/images/doctor_abhiram.jpg',
            experience: '9+ Years Clinical Mastery',
            bio: 'Dr. Abhiram holds a Master’s degree in Orthodontics and Dentofacial Orthopedics. He is a certified clear aligner provider who specializes in customized digital smile corrections, Damon self-ligating braces, and pediatric skeletal jaw growth modulation.',
            specialties: [
                'Clear Aligners (Invisible Teeth Alignment)',
                'Ceramic & Self-Ligating Fixed Braces',
                'Dentofacial Orthopedics & Bite Rehabilitation',
                'Adult Orthodontics & Relapse Management',
                'Digital 3D Smile Sequencing'
            ],
            philosophy: '"Orthodontics is where precision engineering meets dental artistry. A well-aligned bite improves facial aesthetics, airway health, and lifelong self-confidence."'
        }
    };

    function openDoctorModal(doctorKey) {
        const doctor = doctorData[doctorKey];
        if (!doctor || !modalBody) return;

        modalBody.innerHTML = `
            <div style="display: flex; gap: 24px; align-items: center; margin-bottom: 24px; flex-wrap: wrap;">
                <img src="${doctor.image}" alt="${doctor.name}" style="width: 110px; height: 110px; border-radius: 50%; object-fit: cover; border: 3px solid var(--color-accent-gold);">
                <div>
                    <h3 style="font-size: 1.6rem; color: var(--color-primary-navy); margin-bottom: 4px;">${doctor.name}</h3>
                    <p style="color: var(--color-secondary-teal); font-weight: 700; font-size: 0.9rem; margin-bottom: 4px;">${doctor.credentials}</p>
                    <span style="display: inline-block; font-size: 0.8rem; background: var(--color-bg-ivory); padding: 4px 12px; border-radius: 9999px; border: var(--border-subtle); color: var(--color-primary-navy); font-weight: 600;">${doctor.experience}</span>
                </div>
            </div>
            <div style="margin-bottom: 20px;">
                <h4 style="font-size: 1.1rem; margin-bottom: 8px; color: var(--color-primary-navy);">Clinical Background</h4>
                <p style="font-size: 0.95rem; line-height: 1.7; color: var(--color-text-charcoal);">${doctor.bio}</p>
            </div>
            <div style="margin-bottom: 20px;">
                <h4 style="font-size: 1.1rem; margin-bottom: 10px; color: var(--color-primary-navy);">Clinical Focus & Specialties</h4>
                <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
                    ${doctor.specialties.map(spec => `<li style="display: flex; align-items: center; gap: 10px; font-size: 0.92rem; color: var(--color-text-charcoal);"><span style="color: var(--color-secondary-teal); font-weight: bold;">✓</span> ${spec}</li>`).join('')}
                </ul>
            </div>
            <div style="background: var(--color-bg-ivory); border-left: 3px solid var(--color-accent-gold); padding: 16px; border-radius: 0 12px 12px 0; margin-bottom: 24px;">
                <p style="font-style: italic; font-size: 0.9rem; color: var(--color-primary-navy);">${doctor.philosophy}</p>
            </div>
            <a href="#appointment" class="btn btn-primary btn-full" onclick="document.getElementById('doctor-modal').classList.remove('open');">Schedule Consultation with ${doctor.name}</a>
        `;

        doctorModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    doctorButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const doctorKey = e.currentTarget.getAttribute('data-doctor');
            openDoctorModal(doctorKey);
        });
    });

    if (modalCloseBtn && doctorModal) {
        modalCloseBtn.addEventListener('click', () => {
            doctorModal.classList.remove('open');
            document.body.style.overflow = '';
        });

        doctorModal.addEventListener('click', (e) => {
            if (e.target === doctorModal) {
                doctorModal.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }

    // =========================================================================
    // 9. SCROLL REVEAL (IntersectionObserver)
    // =========================================================================
    const revealElements = document.querySelectorAll('.reveal-up');

    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        revealElements.forEach(el => el.classList.add('active'));
    }
});
