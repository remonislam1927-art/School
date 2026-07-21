/**
 * St. Jude International School - Production Frontend Engine
 * Architect: Senior UI/UX Designer & Expert Frontend Developer
 * Features: Magnetic Physics, Custom Cursor, SPA Routing, Shimmer Loading, Toast Notifications
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  /* ==========================================================================
     1. LOADING SCREEN DISMISSAL & SKELETON REMOVAL
     ========================================================================== */
  const loader = document.getElementById('loader');
  const skeletons = document.querySelectorAll('.skeleton');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.style.opacity = '0';
      loader.style.visibility = 'hidden';
      
      // Remove skeleton shimmer once assets load
      skeletons.forEach(el => el.classList.remove('skeleton'));
      
      // Trigger initial hero animations
      triggerHeroEntrance();
    }, 800);
  });

  // Fallback if window.load already fired
  if (document.readyState === 'complete') {
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
    skeletons.forEach(el => el.classList.remove('skeleton'));
    triggerHeroEntrance();
  }

  function triggerHeroEntrance() {
    document.querySelectorAll('.hero .reveal-up, .hero .reveal-scale, .hero .reveal-left, .hero .reveal-right').forEach(el => {
      el.classList.add('is-revealed');
    });
  }

  /* ==========================================================================
     2. LAGGING MAGNETIC CURSOR & HOVER PHYSICS
     ========================================================================== */
  const cursor = document.getElementById('customCursor');
  const follower = document.getElementById('customCursorFollower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  if (window.innerWidth > 1024) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    });

    // Smooth physics loop for trailing follower
    function animateCursor() {
      followerX += (mouseX - followerX) * 0.15;
      followerY += (mouseY - followerY) * 0.15;
      follower.style.transform = `translate(${followerX}px, ${followerY}px)`;
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Attach custom scaling states to interactive targets
    const magneticTargets = document.querySelectorAll('a, button, .magnetic-target, .card, input, textarea, select');
    magneticTargets.forEach(target => {
      target.addEventListener('mouseenter', () => follower.classList.add('cursor-hover'));
      target.addEventListener('mouseleave', () => follower.classList.remove('cursor-hover'));
    });
  }

  /* ==========================================================================
     3. MAGNETIC BUTTON MATHEMATICS (Awwwards Style)
     ========================================================================== */
  const magneticButtons = document.querySelectorAll('.btn-magnetic');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const h = rect.width / 2;
      const v = rect.height / 2;
      const deltaX = e.clientX - rect.left - h;
      const deltaY = e.clientY - rect.top - v;
      
      // Pull button 25% toward the mouse
      btn.style.transform = `translate(${deltaX * 0.25}px, ${deltaY * 0.25}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });

  /* ==========================================================================
     4. RIPPLE CLICK MICRO-INTERACTION
     ========================================================================== */
  document.addEventListener('click', (e) => {
    const rippleBtn = e.target.closest('.ripple-btn');
    if (rippleBtn) {
      const rect = rippleBtn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      
      rippleBtn.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }
  });

  /* ==========================================================================
     5. TOP VIEWPORT SCROLL PROGRESS & STICKY NAVBAR
     ========================================================================== */
  const scrollProgress = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    
    scrollProgress.style.width = `${progress}%`;
    scrollProgress.setAttribute('aria-valuenow', Math.round(progress));

    // Sticky Navbar Toggle
    if (scrollTop > 50) {
      navbar.classList.add('sticky');
      backToTopBtn.classList.add('visible');
    } else {
      navbar.classList.remove('sticky');
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ==========================================================================
     6. SINGLE PAGE APPLICATION (SPA) ROUTING ENGINE
     ========================================================================== */
  const navLinksContainer = document.getElementById('navLinks');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const views = document.querySelectorAll('.view-section');

  function switchView(targetId) {
    // Hide all view sections
    views.forEach(view => view.classList.remove('active'));

    // Activate target section
    const targetView = document.getElementById(targetId);
    if (targetView) {
      targetView.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });

      // Trigger scroll reveals in new view
      setTimeout(() => triggerSectionReveals(targetView), 100);
    }

    // Update nav active states
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('data-nav') === targetId) {
        item.classList.add('active');
      }
    });

    // Close mobile menu
    navLinksContainer.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('data-nav');
      if (targetId) {
        e.preventDefault();
        switchView(targetId);
      }
    });
  });

  // Mobile Menu Toggle
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    mobileMenuBtn.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars-staggered';
  });

  // Mobile Dropdown Toggle
  const dropdownToggle = document.querySelector('.dropdown-toggle');
  const navDropdown = document.querySelector('.nav-dropdown');
  if (dropdownToggle && navDropdown) {
    dropdownToggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        navDropdown.classList.toggle('show');
      }
    });
  }

  /* ==========================================================================
     7. INTERSECTION OBSERVER: SCROLL REVEALS & COUNTERS
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  function triggerSectionReveals(parent = document) {
    parent.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
      revealObserver.observe(el);
    });
  }
  triggerSectionReveals();

  // Number Counter & Progress Bar Animation
  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = target / 50; // 50 animation frames

        const updateCount = () => {
          count += speed;
          if (count < target) {
            counter.innerText = Math.ceil(count);
            requestAnimationFrame(updateCount);
          } else {
            counter.innerText = target;
          }
        };
        updateCount();

        // Animate corresponding progress bar
        const statItem = counter.closest('.stat-item');
        if (statItem) {
          const progressFill = statItem.querySelector('.progress-fill');
          if (progressFill) {
            progressFill.style.width = progressFill.getAttribute('data-progress');
          }
        }

        observer.unobserve(counter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => counterObserver.observe(counter));

  /* ==========================================================================
     8. DARK / LIGHT THEME TOGGLE WITH LOCALSTORAGE
     ========================================================================== */
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeIcon = themeToggleBtn.querySelector('i');
  
  const storedTheme = localStorage.getItem('stjude_theme') || 'light';
  document.documentElement.setAttribute('data-theme', storedTheme);
  updateThemeUI(storedTheme);

  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('stjude_theme', newTheme);
    updateThemeUI(newTheme);
    showToast('success', `Switched to ${newTheme.toUpperCase()} Mode`);
  });

  function updateThemeUI(theme) {
    themeIcon.className = theme === 'dark' ? 'fa-solid fa-sun text-accent' : 'fa-solid fa-moon';
  }

  /* ==========================================================================
     9. INTERACTIVE TESTIMONIAL SLIDER (Touch & Click Support)
     ========================================================================== */
  const track = document.getElementById('testimonialTrack');
  const dots = document.querySelectorAll('#sliderDots .dot');
  const prevBtn = document.getElementById('prevTestimonial');
  const nextBtn = document.getElementById('nextTestimonial');
  let currentSlide = 0;
  const totalSlides = dots.length;

  function updateSlider(index) {
    if (index < 0) index = totalSlides - 1;
    if (index >= totalSlides) index = 0;
    currentSlide = index;
    
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach(d => d.classList.remove('active'));
    dots[currentSlide].classList.add('active');
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => updateSlider(currentSlide - 1));
    nextBtn.addEventListener('click', () => updateSlider(currentSlide + 1));
    dots.forEach((dot, idx) => dot.addEventListener('click', () => updateSlider(idx)));

    // Auto-advance slider every 6 seconds
    setInterval(() => updateSlider(currentSlide + 1), 6000);
  }

  /* ==========================================================================
     10. ACCORDION FAQS & FILTERABLE MASONRY GALLERY
     ========================================================================== */
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isExpanded = header.getAttribute('aria-expanded') === 'true';
      
      // Close all accordions
      document.querySelectorAll('.accordion-item').forEach(acc => {
        acc.classList.remove('active');
        acc.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
      });

      // Open clicked item if previously closed
      if (!isExpanded) {
        item.classList.add('active');
        header.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      galleryItems.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
          item.style.display = 'block';
          setTimeout(() => { item.style.opacity = '1'; item.style.transform = 'scale(1)'; }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => item.style.display = 'none', 400);
        }
      });
    });
  });

  /* ==========================================================================
     11. IMAGE LIGHTBOX MODAL
     ========================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.querySelector('.lightbox-close');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-title').innerText;
      
      lightboxImg.src = img.src;
      lightboxCaption.innerText = title;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightboxModal() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightboxModal);
  window.addEventListener('click', (e) => { if (e.target === lightbox) closeLightboxModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightboxModal(); });

  /* ==========================================================================
     12. TOAST NOTIFICATION SYSTEM & FORM VALIDATION
     ========================================================================== */
  const toastContainer = document.getElementById('toastContainer');

  function showToast(type, message) {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icon = type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation';
    toast.innerHTML = `
      <i class="fa-solid ${icon} toast-icon"></i>
      <span class="toast-message font-semibold font-sm">${message}</span>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 50);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 4000);
  }

  // Real-time Form Validation
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      // Validate Name
      const name = document.getElementById('formName');
      if (name.value.trim().length < 2) {
        name.parentElement.classList.add('error');
        isValid = false;
      } else {
        name.parentElement.classList.remove('error');
      }

      // Validate Email
      const email = document.getElementById('formEmail');
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        email.parentElement.classList.add('error');
        isValid = false;
      } else {
        email.parentElement.classList.remove('error');
      }

      // Validate Message
      const msg = document.getElementById('formMessage');
      if (msg.value.trim().length < 10) {
        msg.parentElement.classList.add('error');
        isValid = false;
      } else {
        msg.parentElement.classList.remove('error');
      }

      if (isValid) {
        const submitBtn = document.getElementById('submitBtn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span>Transmitting...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
        submitBtn.disabled = true;

        setTimeout(() => {
          submitBtn.innerHTML = `<span>Inquiry Transmitted!</span> <i class="fa-solid fa-check"></i>`;
          submitBtn.style.background = '#10B981';
          showToast('success', 'Official inquiry received. Our admissions team will respond within 24 hours.');
          contactForm.reset();

          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
          }, 3500);
        }, 1500);
      } else {
        showToast('error', 'Please correct the highlighted errors before transmitting.');
      }
    });

    // Remove error class on typing
    contactForm.querySelectorAll('.form-control').forEach(input => {
      input.addEventListener('input', () => input.parentElement.classList.remove('error'));
    });
  }

  // Newsletter Submission Mock
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input');
      if (input.value && input.value.includes('@')) {
        showToast('success', 'Subscribed to The St. Jude Gazette dispatches!');
        input.value = '';
      } else {
        showToast('error', 'Please enter a valid email address.');
      }
    });
  }

  /* ==========================================================================
     13. 3D CARD TILT HOVER PHYSICS (Apple / Awwwards Style)
     ========================================================================== */
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = ((y - centerY) / centerY) * -6; // Max 6 deg tilt
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });

});