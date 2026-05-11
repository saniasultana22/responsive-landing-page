/* =========================================
   script.js — Navigation Interactivity
   =========================================
   Handles:
   1. Scroll detection → adds .scrolled to #navbar
   2. Active section tracking → highlights current link
   3. Smooth scroll for anchor links
   4. Mobile hamburger menu toggle
   5. Close mobile menu on link click
   ========================================= */

(function () {
  "use strict";

  /* ── DOM references ── */
  const navbar    = document.getElementById("navbar");
  const hamburger = document.getElementById("hamburger");
  const navLinks  = document.getElementById("navLinks");
  const navItems  = document.querySelectorAll(".nav-item");
  const sections  = document.querySelectorAll("section[id]");

  /* ==========================================
     1. SCROLL — change nav style past 60px
     ========================================== */
  const SCROLL_THRESHOLD = 60;   // px before style kicks in

  function onScroll() {
    /* Toggle .scrolled class */
    if (window.scrollY > SCROLL_THRESHOLD) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    /* Highlight the active section link */
    highlightActiveSection();
  }

  /* Run once on load in case page is already scrolled */
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });


  /* ==========================================
     2. ACTIVE SECTION TRACKING
        Uses IntersectionObserver for efficiency
     ========================================== */
  const observerOptions = {
    root: null,
    rootMargin: "-40% 0px -55% 0px",  // fires when section is in the middle band
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActiveLink(entry.target.id);
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));

  function setActiveLink(id) {
    navItems.forEach(item => {
      item.classList.remove("active");
      const href = item.getAttribute("href");
      if (href === `#${id}`) {
        item.classList.add("active");
      }
    });
  }

  /* Fallback: manual highlight based on scroll position */
  function highlightActiveSection() {
    let current = "";
    const scrollPos = window.scrollY + window.innerHeight * 0.4;

    sections.forEach(section => {
      const top = section.offsetTop;
      if (scrollPos >= top) {
        current = section.getAttribute("id");
      }
    });

    if (current) setActiveLink(current);
  }


  /* ==========================================
     3. SMOOTH SCROLL for all anchor links
     ========================================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (!target) return;

      e.preventDefault();

      const navHeight = navbar.offsetHeight;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: targetTop, behavior: "smooth" });

      /* Close mobile menu if open */
      closeMobileMenu();
    });
  });


  /* ==========================================
     4. MOBILE HAMBURGER TOGGLE
     ========================================== */
  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);

    /* Prevent body scroll while menu is open */
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  function closeMobileMenu() {
    navLinks.classList.remove("open");
    hamburger.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }


  /* ==========================================
     5. CLOSE MENU on outside click
     ========================================== */
  document.addEventListener("click", (e) => {
    if (
      navLinks.classList.contains("open") &&
      !navLinks.contains(e.target) &&
      !hamburger.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });


  /* ==========================================
     6. KEYBOARD ACCESSIBILITY — Escape closes menu
     ========================================== */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      closeMobileMenu();
      hamburger.focus();
    }
  });


  /* ==========================================
     7. RESIZE — reset mobile menu on desktop
     ========================================== */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });

})();
