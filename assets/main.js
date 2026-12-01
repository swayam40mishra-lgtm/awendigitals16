
/* ==================================================
   AWEN DIGITALS
   MAIN WEBSITE JAVASCRIPT
   Shared functionality across all pages
================================================== */

(() => {

  "use strict";

  const CONFIG = window.AWEN_CONFIG || {};

  const SETTINGS = CONFIG.settings || {};

  /* ==================================================
     HELPERS
  ================================================== */

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const getWhatsAppNumber = () => {

    const number = String(
      CONFIG.whatsappNumber || ""
    ).replace(/\D/g, "");

    if (
      number.length < 10 ||
      number.length > 15
    ) {
      return "";
    }

    return number;

  };

  const getWhatsAppURL = (message) => {

    const number = getWhatsAppNumber();

    if (!number) return "";

    return (
      "https://wa.me/" +
      number +
      "?text=" +
      encodeURIComponent(message)
    );

  };


  /* ==================================================
     1. FOOTER YEAR
  ================================================== */

  function updateYear() {

    $$("[data-year]").forEach((element) => {

      element.textContent =
        new Date().getFullYear();

    });

  }


  /* ==================================================
     2. MOBILE NAVIGATION
  ================================================== */

  function setupMobileNavigation() {

    const menuButton = $(".menu-toggle");

    const navigation = $(".nav-links");

    if (!menuButton || !navigation) return;

    if (SETTINGS.enableMobileMenu === false) return;


    const closeMenu = () => {

      navigation.classList.remove("open");

      menuButton.setAttribute(
        "aria-expanded",
        "false"
      );

      menuButton.setAttribute(
        "aria-label",
        "Open navigation"
      );

      menuButton.textContent = "☰";

    };


    const openMenu = () => {

      navigation.classList.add("open");

      menuButton.setAttribute(
        "aria-expanded",
        "true"
      );

      menuButton.setAttribute(
        "aria-label",
        "Close navigation"
      );

      menuButton.textContent = "✕";

    };


    menuButton.addEventListener("click", () => {

      const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }

    });


    // Close after clicking a navigation link

    $$(".nav-links a").forEach((link) => {

      link.addEventListener("click", closeMenu);

    });


    // Close on outside click

    document.addEventListener("click", (event) => {

      if (
        !navigation.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }

    });


    // Close with Escape

    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });


    // Close on desktop resize

    window.addEventListener("resize", () => {

      if (window.innerWidth > 760) {
        closeMenu();
      }

    });

  }


  /* ==================================================
     3. WHATSAPP BUTTONS
  ================================================== */

  function setupWhatsAppButtons() {

    const buttons = $$("[data-wa]");

    buttons.forEach((button) => {

      const message =
        button.dataset.message ||
        CONFIG.defaultMessage ||
        "Hi AWEN DIGITALS! I'd like to discuss a project.";

      const url = getWhatsAppURL(message);

      if (!url) return;

      button.href = url;

      button.target = "_blank";

      button.rel = "noopener noreferrer";

    });

  }


  /* ==================================================
     4. EMAIL BUTTONS
  ================================================== */

  function setupEmailButtons() {

    $$("[data-email]").forEach((button) => {

      const email = String(
        CONFIG.email || ""
      ).trim();

      if (
        email &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ) {

        button.href = "mailto:" + email;

      } else {

        button.href = "contact.html";

      }

    });

  }


  /* ==================================================
     5. FAQ ACCORDION
  ================================================== */

  function setupFAQs() {

    if (SETTINGS.enableFaqAccordion !== true) {
      return;
    }

    const faqItems = $$(".faq-item");

    faqItems.forEach((item) => {

      item.addEventListener("toggle", () => {

        if (!item.open) return;

        faqItems.forEach((otherItem) => {

          if (otherItem !== item) {
            otherItem.open = false;
          }

        });

      });

    });

  }


  /* ==================================================
     6. CONTACT FORM
  ================================================== */

  function setupContactForm() {

    const form = $("#project-form");

    if (!form) return;


    form.addEventListener("submit", (event) => {

      event.preventDefault();

      if (!form.reportValidity()) return;


      const formData = new FormData(form);

      const name = String(
        formData.get("name") || ""
      ).trim();

      const business = String(
        formData.get("business") || ""
      ).trim();

      const service = String(
        formData.get("service") || ""
      ).trim();

      const budget = String(
        formData.get("budget") || ""
      ).trim();

      const details = String(
        formData.get("details") || ""
      ).trim();


      const message = [

        "Hello AWEN DIGITALS!",

        "",

        "I would like to discuss a project.",

        "",

        "Name: " + name,

        "Business: " +
          (business || "Not provided"),

        "Service: " + service,

        "Budget: " +
          (budget || "Not decided"),

        "",

        "Project details:",

        details

      ].join("\n");


      // Open WhatsApp with pre-filled enquiry

      const whatsappURL =
        getWhatsAppURL(message);


      if (whatsappURL) {

        window.open(
          whatsappURL,
          "_blank",
          "noopener,noreferrer"
        );

        return;

      }


      // Fallback if WhatsApp is not configured

      if (
        SETTINGS.enableFormDownloadFallback !== false
      ) {

        downloadEnquiry(message);

      }

    });

  }


  /* ==================================================
     7. DOWNLOAD ENQUIRY
  ================================================== */

  function downloadEnquiry(message) {

    const blob = new Blob(

      [message],

      {
        type: "text/plain;charset=utf-8"
      }

    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "awen-project-enquiry.txt";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

  }


  /* ==================================================
     8. SMOOTH SCROLL
  ================================================== */

  function setupSmoothScroll() {

    if (SETTINGS.enableSmoothScroll === false) {
      return;
    }

    $$('a[href^="#"]').forEach((link) => {

      link.addEventListener("click", (event) => {

        const targetId =
          link.getAttribute("href");

        if (!targetId || targetId === "#") {
          return;
        }

        let target;

        try {

          target = $(targetId);

        } catch {

          return;

        }

        if (!target) return;

        event.preventDefault();

        const reducedMotion =
          window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;

        target.scrollIntoView({

          behavior: reducedMotion
            ? "auto"
            : "smooth",

          block: "start"

        });

      });

    });

  }


  /* ==================================================
     9. PREVENT EMPTY LINK JUMPS
  ================================================== */

  function setupEmptyLinks() {

    $$('a[href="#"]').forEach((link) => {

      link.addEventListener("click", (event) => {

        event.preventDefault();

      });

    });

  }


  /* ==================================================
     10. INITIALIZE WEBSITE
  ================================================== */

  function initializeWebsite() {

    updateYear();

    setupMobileNavigation();

    setupWhatsAppButtons();

    setupEmailButtons();

    setupFAQs();

    setupContactForm();

    setupSmoothScroll();

    setupEmptyLinks();

    console.info(
      "AWEN DIGITALS website initialized successfully."
    );

  }


  // Run after HTML is ready

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      initializeWebsite
    );

  } else {

    initializeWebsite();

  }

})();
