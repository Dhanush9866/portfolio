/**
 * PERSONAL PORTFOLIO - K. DHANUSH (236M1A0564)
 * BVC College of Engineering | OTP Technologies Web Development Internship Review
 *
 * Implements:
 * 1. Mobile Menu Toggle
 * 2. Theme Toggle (Dark / Light with LocalStorage persistence)
 * 3. Smooth Scrolling & Active Section Highlighting (ScrollSpy)
 * 4. Project Filtering (All, Featured PPT Projects, Full-Stack, Frontend)
 * 5. Project Details Modal (Lampose, CBM, Inspectors, Brelis, Adios)
 * 6. Contact Form Client-Side Validation Flow (Slide 07):
 *    - 01. Select elements: getElementById()
 *    - 02. Listen for submit: addEventListener()
 *    - 03. Read user input: value.trim()
 *    - 04. Check required fields: if / validation
 *    - 05. Show status message: textContent & reset form
 * 7. Back-to-Top Button
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. MOBILE NAVIGATION TOGGLE
  // --------------------------------------------------------------------------
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', !isExpanded);
      navToggle.classList.toggle('open');
      mainNav.classList.toggle('active');
    });

    // Close menu when any nav link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        mainNav.classList.remove('active');
      });
    });
  }

  // --------------------------------------------------------------------------
  // 2. THEME TOGGLE (LIGHT / DARK)
  // --------------------------------------------------------------------------
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('kd_portfolio_theme') || 'light';

  // Apply saved theme
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('kd_portfolio_theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('kd_portfolio_theme', 'dark');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. HEADER SCROLL EFFECT & ACTIVE LINK HIGHLIGHT (SCROLLSPY)
  // --------------------------------------------------------------------------
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Sticky header shadow
    if (header) {
      if (scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // ScrollSpy active link
    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const matchingLink = document.querySelector(`.nav-list a[href*="${sectionId}"]`);

      if (matchingLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          matchingLink.classList.add('active');
        } else {
          matchingLink.classList.remove('active');
        }
      }
    });

    // Back to top visibility
    if (backToTopBtn) {
      if (scrollY > 400) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.pointerEvents = 'auto';
      } else {
        backToTopBtn.style.opacity = '0.7';
      }
    }
  });

  // Back to top click
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 4. PROJECT FILTERING LOGIC
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        if (filterValue === 'all' || categories.includes(filterValue)) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 5. PROJECT DETAIL MODAL DATA & HANDLER
  // --------------------------------------------------------------------------
  const projectDetails = {
    lampose: {
      title: 'Lampose — Hospitality & Service Platform',
      meta: 'Multi-Tier System • Admin, Backend, Frontend & Mobile Client',
      description: 'Lampose is a comprehensive web and mobile ecosystem designed for lodging discovery, vendor onboarding, and guest reservation management. Modeled after premier hospitality platforms with custom administrative oversight.',
      architecture: [
        'admin/: Dedicated management portal with Vite, React, Oxlint, and administrative dashboards.',
        'backend/: Express.js REST API with modular controllers, services, database models, and seeding scripts.',
        'frontend/: User-facing web application with Vite, responsive design, and booking flows.',
        'LamposeClone: Expo & React Native mobile client for on-the-go user interactions.',
        'Active Branches on GitHub: 2cors, admin, api, app, cors, fix1, main, onboard, ui, verification.'
      ],
      models: [
        'Admin.js: Administrative role authorization & privilege management.',
        'Property.js: Property catalog, pricing, amenities, room specifications, and availability.',
        'VerificationRequest.js: KYC, property audits, and documentation approval lifecycles.',
        'PermissionRequest.js: Fine-grained access control permissions for field operators.'
      ],
      github: 'https://github.com/Dhanush9866/Lampose'
    },
    cbm: {
      title: 'CBM — Community & Business Management',
      meta: 'Enterprise Portal • Operations & Workflow Automation',
      description: 'Community & Business Management (CBM) system is an integrated platform created to bridge internal business workflows, member communication, service task assignment, and records oversight into a consolidated web dashboard.',
      architecture: [
        'Centralized dashboard managing user memberships, service requests, and notifications.',
        'Semantic HTML5 page layout with intuitive card modules and responsive navigation.',
        'CSS Flexbox and 2D Grid layouts ensuring clean presentation on desktops, tablets, and phones.',
        'Interactive JavaScript modules handling search filtering, status toggling, and client validation.'
      ],
      models: [
        'Directory Management: Categorized member and vendor directory.',
        'Service Pipeline: Tracking tickets and requests from creation to resolution.',
        'Notification Feed: Real-time broadcast alerts and updates.'
      ],
      github: 'https://github.com/Dhanush9866'
    },
    inspectors: {
      title: 'Inspectors — Audit & Verification Module',
      meta: 'Sub-system of Lampose • Quality Assurance & Verification',
      description: 'The Inspectors module provides audit and quality-control workflows for property and vendor onboarding. It enables authorized inspectors to review premises, inspect legal compliance, verify safety standards, and submit structured audit reports.',
      architecture: [
        'inspectCollections.js: Automated diagnostic scripts inspecting database integrity and schemas.',
        'VerificationRequest Model: Stores inspector feedback, timestamps, photographic proof, and status.',
        'PermissionRequest Lifecycle: Enforces that only certified inspectors can mark listings as verified.',
        'Express Routing: Secure endpoints with role middleware preventing unauthorized modifications.'
      ],
      models: [
        'Verification Flow: Pending Submission → Inspector Assigned → On-site Audit → Approval / Rejection.',
        'Safety Checklist: Compliance metrics for hygiene, fire safety, and infrastructure.'
      ],
      github: 'https://github.com/Dhanush9866/Lampose'
    },
    brelis: {
      title: 'Brelis — Modern Web Platform',
      meta: 'Responsive Web UI • Component-Driven Architecture',
      description: 'Brelis is an enterprise-oriented web application highlighting modern front-end design patterns, CSS Box Model precision, accessible navigation structures, and fluid responsive adaptability across all screen dimensions.',
      architecture: [
        'Semantic HTML5 layout structure with clear section demarcation.',
        'Advanced CSS3 Box Model (margin, border, padding, content) with border-box discipline.',
        'CSS Grid and Flexbox alignment systems ensuring zero horizontal overflow.',
        'DOM script event handlers providing immediate UI feedback on user interaction.'
      ],
      models: [
        'Service Showcase: Interactive cards detailing service capabilities.',
        'Client Testimonials & Feedback: Dynamic reviews carousel.'
      ],
      github: 'https://github.com/Dhanush9866'
    },
    adios: {
      title: 'Adios — Event & Ceremony Portal',
      meta: 'Interactive Event Web Application • RSVP & Multimedia',
      description: 'Adios is an interactive web portal engineered for milestone events, farewell assemblies, and community gatherings. It centralizes program schedules, attendee RSVP registrations, tribute messages, and media photo galleries.',
      architecture: [
        'Responsive timeline showing chronological event programs and guest speaker rosters.',
        'Client-side validated RSVP registration form preventing empty submissions.',
        'Dynamic message wall where guests post farewell tributes and congratulations.',
        'Optimized CSS media queries ensuring seamless access on attendees’ mobile phones.'
      ],
      models: [
        'Schedule Tracker: Minute-by-minute ceremony agenda.',
        'Guest Registry: Digital attendance check-in and confirmation notes.'
      ],
      github: 'https://github.com/Dhanush9866'
    },
    'surya-logistics': {
      title: 'Sri Surya Logistics — MERN Stack Portal',
      meta: 'client/ + server/ Architecture • Peravali NH-216, AP',
      description: 'Premium single-page web application engineered for Sri Surya Logistics, located along National Highway 216 in Peravali. Offers freight quoting, fleet listings, route inquiries, and direct communication channels.',
      architecture: [
        'client/: Responsive React application with modern UI components.',
        'server/: Node.js and Express RESTful API server.',
        'Freight inquiry forms with instant client feedback and clean styling.'
      ],
      models: [
        'Quote Engine: Estimates transport costs based on cargo weight and distance.',
        'Fleet Showcase: Catalog of commercial trucks and freight carriers.'
      ],
      github: 'https://github.com/Dhanush9866/SriSuryaLogistics'
    },
    'krishna-grand': {
      title: 'Krishna Grand Luxury Rooms — Hotel Booking App',
      meta: 'Full-Stack Node.js/Express • Room Reservation System',
      description: 'Hotel room reservation and luxury suite showcase web application. Built with full separation of frontend presentation and backend booking operations.',
      architecture: [
        'backend/: Express API managing room availability, rates, and booking confirmations.',
        'frontend/: Elegant presentation of luxury suites, amenities, and booking dates.'
      ],
      models: [
        'Room Inventory: Real-time suite availability checks.',
        'Reservation System: Date picker and guest tally handling.'
      ],
      github: 'https://github.com/Dhanush9866/KrishnaGrand'
    },
    'currency-converter': {
      title: 'Currency Converter — Real-Time Exchange Tool',
      meta: 'Vanilla JS, HTML5 & CSS3 • API Integration',
      description: 'Clean, responsive web tool that calculates real-time currency conversions between worldwide fiat currencies. Highlights fundamental DOM manipulation and asynchronous API handling.',
      architecture: [
        'currencyconverter.js: Fetching rates, computing exchange math, updating flags.',
        'currencyconverter.css: Polished box-model styling with custom dropdown flags.',
        'index.html: Accessible markup with input groups.'
      ],
      models: [
        'Dynamic conversion formula updating upon keystrokes or currency selection.'
      ],
      github: 'https://github.com/Dhanush9866/Currency-Converter'
    },
    nevyra: {
      title: 'Nevyra — Modern Multi-Category E-Commerce',
      meta: 'TypeScript, React & Tailwind CSS • Category Sync Engine',
      description: 'Feature-rich e-commerce showcase featuring dynamic category carousels, catalog grid groups, administrative synchronization reports, and mobile-first navigation.',
      architecture: [
        'Carousel Categories: Auto-scrolling category navigation with responsive snap.',
        'Grid Group Validation: Rigorous layout alignment preventing content distortion.',
        'TypeScript + Tailwind CSS: Scalable typed UI architecture.'
      ],
      models: [
        'Category Sync: Keeps product groups coordinated across inventory.'
      ],
      github: 'https://github.com/Dhanush9866/Nevyra'
    }
  };

  const projectModal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalContent = document.getElementById('modalContent');
  const detailBtns = document.querySelectorAll('.detail-btn');

  function openProjectModal(key) {
    const data = projectDetails[key];
    if (!data || !modalContent || !projectModal) return;

    let archHtml = '';
    if (data.architecture && data.architecture.length > 0) {
      archHtml = `
        <h4 class="modal-section-title"><i class="bi bi-diagram-3"></i> System Architecture & Modules</h4>
        <ul>
          ${data.architecture.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      `;
    }

    let modelsHtml = '';
    if (data.models && data.models.length > 0) {
      modelsHtml = `
        <h4 class="modal-section-title"><i class="bi bi-layers-half"></i> Key Data Models & Modules</h4>
        <ul>
          ${data.models.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      `;
    }

    modalContent.innerHTML = `
      <h3>${data.title}</h3>
      <div class="modal-meta">${data.meta}</div>
      <p>${data.description}</p>
      ${archHtml}
      ${modelsHtml}
      <div style="margin-top: 1.5rem; display: flex; gap: 0.75rem;">
        <a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          <i class="bi bi-github"></i> Open on GitHub
        </a>
        <button id="modalInnerClose" class="btn btn-secondary btn-sm">Close</button>
      </div>
    `;

    projectModal.classList.add('active');
    projectModal.setAttribute('aria-hidden', 'false');

    // Attach listener to inner close button
    const innerClose = document.getElementById('modalInnerClose');
    if (innerClose) {
      innerClose.addEventListener('click', closeProjectModal);
    }
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    projectModal.setAttribute('aria-hidden', 'true');
  }

  detailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const projKey = btn.getAttribute('data-project');
      if (projKey) openProjectModal(projKey);
    });
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('active')) {
      closeProjectModal();
    }
  });

  // --------------------------------------------------------------------------
  // 6. CONTACT FORM VALIDATION FLOW (Slide 07 & 10 of PPT)
  // --------------------------------------------------------------------------
  // Step 01: Select elements using getElementById()
  const contactForm = document.getElementById('contactForm');
  const userNameInput = document.getElementById('userName');
  const userEmailInput = document.getElementById('userEmail');
  const userSubjectInput = document.getElementById('userSubject');
  const userMessageInput = document.getElementById('userMessage');
  const contactStatus = document.getElementById('contactStatus');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const subjectError = document.getElementById('subjectError');
  const messageError = document.getElementById('messageError');

  // Simple regex for email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function clearErrors() {
    [nameError, emailError, subjectError, messageError].forEach((errEl) => {
      if (errEl) errEl.textContent = '';
    });
    [userNameInput, userEmailInput, userSubjectInput, userMessageInput].forEach((inputEl) => {
      if (inputEl) {
        inputEl.classList.remove('is-invalid');
        inputEl.classList.remove('is-valid');
      }
    });
  }

  // Step 02: Listen for submit via addEventListener()
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      // Prevent default page refresh
      event.preventDefault();

      clearErrors();

      // Step 03: Read user input using value.trim()
      const name = userNameInput ? userNameInput.value.trim() : '';
      const email = userEmailInput ? userEmailInput.value.trim() : '';
      const subject = userSubjectInput ? userSubjectInput.value.trim() : '';
      const message = userMessageInput ? userMessageInput.value.trim() : '';

      let isValid = true;

      // Step 04: Check required fields using if / validation logic
      // Check Name
      if (name === '') {
        if (nameError) nameError.textContent = 'Please enter your full name.';
        if (userNameInput) userNameInput.classList.add('is-invalid');
        isValid = false;
      } else if (name.length < 2) {
        if (nameError) nameError.textContent = 'Name must be at least 2 characters.';
        if (userNameInput) userNameInput.classList.add('is-invalid');
        isValid = false;
      } else {
        if (userNameInput) userNameInput.classList.add('is-valid');
      }

      // Check Email
      if (email === '') {
        if (emailError) emailError.textContent = 'Please enter your email address.';
        if (userEmailInput) userEmailInput.classList.add('is-invalid');
        isValid = false;
      } else if (!emailPattern.test(email)) {
        if (emailError) emailError.textContent = 'Please enter a valid email format (e.g. name@domain.com).';
        if (userEmailInput) userEmailInput.classList.add('is-invalid');
        isValid = false;
      } else {
        if (userEmailInput) userEmailInput.classList.add('is-valid');
      }

      // Check Subject
      if (subject === '') {
        if (subjectError) subjectError.textContent = 'Please provide a subject or reason for contacting.';
        if (userSubjectInput) userSubjectInput.classList.add('is-invalid');
        isValid = false;
      } else if (subject.length < 3) {
        if (subjectError) subjectError.textContent = 'Subject must be at least 3 characters.';
        if (userSubjectInput) userSubjectInput.classList.add('is-invalid');
        isValid = false;
      } else {
        if (userSubjectInput) userSubjectInput.classList.add('is-valid');
      }

      // Check Message
      if (message === '') {
        if (messageError) messageError.textContent = 'Please enter your message.';
        if (userMessageInput) userMessageInput.classList.add('is-invalid');
        isValid = false;
      } else if (message.length < 10) {
        if (messageError) messageError.textContent = 'Message is too short (minimum 10 characters required).';
        if (userMessageInput) userMessageInput.classList.add('is-invalid');
        isValid = false;
      } else {
        if (userMessageInput) userMessageInput.classList.add('is-valid');
      }

      // Step 05: Show status message using textContent & reset form on success
      if (contactStatus) {
        contactStatus.style.display = 'flex';

        if (isValid) {
          contactStatus.className = 'status-message success';
          contactStatus.innerHTML = `
            <i class="bi bi-check-circle-fill" style="font-size: 1.25rem;"></i>
            <div>
              <strong>Message Validated Successfully!</strong>
              <div style="font-size: 0.85rem; margin-top: 2px;">
                Thank you, ${name}! Your form has passed client-side validation as outlined in Slide 07.
              </div>
            </div>
          `;

          // Reset the form fields
          contactForm.reset();

          // Clear valid green borders after 4 seconds
          setTimeout(() => {
            clearErrors();
          }, 4000);
        } else {
          contactStatus.className = 'status-message error';
          contactStatus.innerHTML = `
            <i class="bi bi-exclamation-triangle-fill" style="font-size: 1.25rem;"></i>
            <div>
              <strong>Validation Incomplete</strong>
              <div style="font-size: 0.85rem; margin-top: 2px;">
                Please correct the highlighted fields above and submit again.
              </div>
            </div>
          `;
        }

        // Scroll status into view if not visible
        contactStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    // Reset button clear status
    contactForm.addEventListener('reset', () => {
      clearErrors();
      if (contactStatus) {
        contactStatus.style.display = 'none';
        contactStatus.textContent = '';
      }
    });
  }

  // --------------------------------------------------------------------------
  // 7. CURRENT YEAR DYNAMIC UPDATE
  // --------------------------------------------------------------------------
  const currentYearSpan = document.getElementById('currentYear');
  if (currentYearSpan) {
    currentYearSpan.textContent = new Date().getFullYear();
  }
});
