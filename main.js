/**
 * Srushti H S — Portfolio JavaScript
 * Modern, clean, zero-dependency, vanilla JS.
 * Zero console errors, zero layout shifts, zero glitches.
 */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // Check prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================================
     1. Sticky Header & Active Navigation Highlight
     ========================================================================== */
  const header = document.getElementById("site-header");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  function handleHeaderScroll() {
    if (window.scrollY > 30) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // Highlight active section on scroll
  const sectionObserverOptions = {
    root: null,
    rootMargin: "-25% 0px -65% 0px",
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, sectionObserverOptions);

  sections.forEach((section) => sectionObserver.observe(section));

  /* ==========================================================================
     2. Mobile Menu (Overlay, Keyboard Accessible, Scroll Lock)
     ========================================================================== */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileOverlay = document.getElementById("mobile-overlay");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  let isMenuOpen = false;
  let previousActiveElement = null;

  function openMobileMenu() {
    isMenuOpen = true;
    previousActiveElement = document.activeElement;
    menuToggle.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    mobileOverlay.classList.add("active");
    mobileOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    // Focus first link in mobile menu
    if (mobileNavLinks.length > 0) {
      mobileNavLinks[0].focus();
    }
  }

  function closeMobileMenu() {
    isMenuOpen = false;
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    mobileOverlay.classList.remove("active");
    mobileOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");

    if (previousActiveElement && typeof previousActiveElement.focus === "function") {
      previousActiveElement.focus();
    }
  }

  menuToggle.addEventListener("click", () => {
    if (isMenuOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  });

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  // Handle Escape key in mobile menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (isMenuOpen) {
        closeMobileMenu();
      }
      if (isLightboxOpen) {
        closeLightbox();
      }
    }
  });

  /* ==========================================================================
     3. Scroll Reveal Animation (IntersectionObserver)
     ========================================================================== */
  const revealElements = document.querySelectorAll(".reveal");

  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add("revealed"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.1,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }

  /* ==========================================================================
     4. Accessible Lightbox with Navigation & Swipe Support
     ========================================================================== */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCloseBtn = document.getElementById("lightbox-close");
  const lightboxPrevBtn = document.getElementById("lightbox-prev");
  const lightboxNextBtn = document.getElementById("lightbox-next");
  const lightboxBackdrop = document.querySelector(".lightbox-backdrop");

  const lightboxTriggers = Array.from(document.querySelectorAll(".lightbox-trigger"));
  let currentGalleryItems = [];
  let currentItemIndex = 0;
  let isLightboxOpen = false;
  let lightboxTriggerElement = null;

  function buildGalleryData(trigger) {
    // Check if trigger belongs to a specific gallery group
    const group = trigger.getAttribute("data-gallery");
    if (group) {
      currentGalleryItems = lightboxTriggers.filter(
        (t) => t.getAttribute("data-gallery") === group
      );
    } else {
      currentGalleryItems = [trigger];
    }
    currentItemIndex = currentGalleryItems.indexOf(trigger);
    if (currentItemIndex === -1) currentItemIndex = 0;
  }

  function displayLightboxItem(index) {
    if (!currentGalleryItems || currentGalleryItems.length === 0) return;
    const item = currentGalleryItems[index];
    const src = item.getAttribute("data-src") || item.getAttribute("src");
    const alt = item.getAttribute("data-alt") || item.getAttribute("alt") || "Enlarged view";
    const caption = item.getAttribute("data-caption") || alt;

    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;

    // Show/hide prev/next buttons
    if (currentGalleryItems.length > 1) {
      lightboxPrevBtn.style.display = "flex";
      lightboxNextBtn.style.display = "flex";
    } else {
      lightboxPrevBtn.style.display = "none";
      lightboxNextBtn.style.display = "none";
    }
  }

  function openLightbox(trigger) {
    lightboxTriggerElement = trigger;
    buildGalleryData(trigger);
    displayLightboxItem(currentItemIndex);

    isLightboxOpen = true;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    // Focus close button inside lightbox
    setTimeout(() => {
      lightboxCloseBtn.focus();
    }, 50);
  }

  function closeLightbox() {
    isLightboxOpen = false;
    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    lightboxImg.src = "";

    if (lightboxTriggerElement && typeof lightboxTriggerElement.focus === "function") {
      lightboxTriggerElement.focus();
    }
  }

  function showNextLightboxItem() {
    if (currentGalleryItems.length <= 1) return;
    currentItemIndex = (currentItemIndex + 1) % currentGalleryItems.length;
    displayLightboxItem(currentItemIndex);
  }

  function showPrevLightboxItem() {
    if (currentGalleryItems.length <= 1) return;
    currentItemIndex = (currentItemIndex - 1 + currentGalleryItems.length) % currentGalleryItems.length;
    displayLightboxItem(currentItemIndex);
  }

  // Attach trigger clicks
  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      openLightbox(trigger);
    });
  });

  // Lightbox controls
  lightboxCloseBtn.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);
  lightboxNextBtn.addEventListener("click", showNextLightboxItem);
  lightboxPrevBtn.addEventListener("click", showPrevLightboxItem);

  // Keyboard navigation for lightbox
  document.addEventListener("keydown", (e) => {
    if (!isLightboxOpen) return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      showNextLightboxItem();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      showPrevLightboxItem();
    } else if (e.key === "Tab") {
      // Focus trap in lightbox
      const focusableEls = lightbox.querySelectorAll(
        "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
      );
      const visibleFocusables = Array.from(focusableEls).filter(
        (el) => el.offsetParent !== null
      );
      if (visibleFocusables.length === 0) return;

      const firstEl = visibleFocusables[0];
      const lastEl = visibleFocusables[visibleFocusables.length - 1];

      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        firstEl.focus();
      }
    }
  });

  // Touch Swipe gestures for mobile lightbox
  let touchStartX = 0;
  let touchEndX = 0;

  lightbox.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true }
  );

  lightbox.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].screenX;
      handleLightboxSwipe();
    },
    { passive: true }
  );

  function handleLightboxSwipe() {
    const swipeThreshold = 50;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > swipeThreshold) {
      if (diff < 0) {
        // Swiped left -> next
        showNextLightboxItem();
      } else {
        // Swiped right -> prev
        showPrevLightboxItem();
      }
    }
  }

  /* ==========================================================================
     5. Contact Form Validation & Mailto Action
     ========================================================================== */
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("form-name");
  const emailInput = document.getElementById("form-email");
  const messageInput = document.getElementById("form-message");

  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorMessage = document.getElementById("error-message");

  function isValidEmail(email) {
    // Robust standard email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateField(input, errorEl, errorMessageText, validationFn) {
    const val = input.value.trim();
    let isValid = true;

    if (!val) {
      isValid = false;
      errorEl.textContent = "This field is required.";
      input.closest(".form-group").classList.add("has-error");
    } else if (validationFn && !validationFn(val)) {
      isValid = false;
      errorEl.textContent = errorMessageText;
      input.closest(".form-group").classList.add("has-error");
    } else {
      errorEl.textContent = "";
      input.closest(".form-group").classList.remove("has-error");
    }
    return isValid;
  }

  // Clear errors on input
  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      const group = input.closest(".form-group");
      if (group.classList.contains("has-error")) {
        group.classList.remove("has-error");
        const errorSpan = group.querySelector(".form-error");
        if (errorSpan) errorSpan.textContent = "";
      }
    });
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNameValid = validateField(nameInput, errorName, "Please enter your name.");
    const isEmailValid = validateField(
      emailInput,
      errorEmail,
      "Please enter a valid email address.",
      isValidEmail
    );
    const isMessageValid = validateField(
      messageInput,
      errorMessage,
      "Please enter your message."
    );

    if (isNameValid && isEmailValid && isMessageValid) {
      const name = encodeURIComponent(nameInput.value.trim());
      const email = encodeURIComponent(emailInput.value.trim());
      const message = encodeURIComponent(messageInput.value.trim());

      const recipient = "srushtihs2005@gmail.com";
      const subject = encodeURIComponent(`Portfolio Inquiry from ${nameInput.value.trim()}`);
      const body = encodeURIComponent(
        `Hello Srushti,\n\nName: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\nMessage:\n${messageInput.value.trim()}\n`
      );

      // Launch default email client directly
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    } else {
      // Focus first invalid input
      if (!isNameValid) {
        nameInput.focus();
      } else if (!isEmailValid) {
        emailInput.focus();
      } else if (!isMessageValid) {
        messageInput.focus();
      }
    }
  });
});
