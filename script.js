(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a, .footer-links a");
  const form = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const yearEl = document.getElementById("year");

  /* Footer year */
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Header scroll state */
  function updateHeader() {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }

  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  /* Mobile navigation */
  navToggle.addEventListener("click", function () {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen);
    navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      navMenu.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
      document.body.style.overflow = "";
    });
  });

  /* Active nav link on scroll */
  const sections = document.querySelectorAll("section[id]");

  function setActiveLink() {
    const scrollY = window.scrollY + 120;
    let current = "";

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollY) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(function (link) {
      const href = link.getAttribute("href");
      if (href === "#" + current) {
        link.classList.add("active");
      } else if (link.closest(".nav-menu")) {
        link.classList.remove("active");
      }
    });
  }

  window.addEventListener("scroll", setActiveLink, { passive: true });
  setActiveLink();

  /* Scroll reveal */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
    });
  }

  /* Flow node stagger animation */
  const flowNodes = document.querySelectorAll(".flow-node");
  if (flowNodes.length && "IntersectionObserver" in window) {
    const flowObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            flowNodes.forEach(function (node, i) {
              node.style.transitionDelay = i * 0.1 + "s";
              node.style.opacity = "1";
              node.style.transform = "translateY(0)";
            });
            flowObserver.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );

    flowNodes.forEach(function (node) {
      node.style.opacity = "0";
      node.style.transform = "translateY(12px)";
      node.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    });

    const flowDiagram = document.querySelector(".flow-diagram");
    if (flowDiagram) flowObserver.observe(flowDiagram);
  }

  /* Contact form (demo — no backend) */
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      formStatus.className = "form-note";
      formStatus.textContent = "";

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      let valid = true;

      form.querySelectorAll(".form-row").forEach(function (row) {
        row.classList.remove("error");
      });

      if (!name) {
        form.name.closest(".form-row").classList.add("error");
        valid = false;
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        form.email.closest(".form-row").classList.add("error");
        valid = false;
      }

      if (!message) {
        form.message.closest(".form-row").classList.add("error");
        valid = false;
      }

      if (!valid) {
        formStatus.className = "form-note error";
        formStatus.textContent = "Please fill in all required fields correctly.";
        return;
      }

      const btn = form.querySelector('button[type="submit"]');
      const originalText = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Sending...";

      setTimeout(function () {
        btn.disabled = false;
        btn.textContent = originalText;
        form.reset();
        formStatus.className = "form-note success";
        formStatus.textContent =
          "Thank you! Your request has been received. A Sentinel specialist will contact you shortly. (Demo — no data was sent.)";
      }, 1200);
    });
  }
})();
