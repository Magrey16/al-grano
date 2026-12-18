const PRELOADER_MAX_WAIT = 1800;

const preloader = document.querySelector(".preloader");

if (preloader) {
  document.documentElement.classList.add("js-preloader-ready");

  let preloaderHidden = false;
  const hidePreloader = () => {
    if (preloaderHidden) {
      return;
    }
    preloaderHidden = true;
    preloader.classList.add("is-hidden");
    preloader.setAttribute("aria-hidden", "true");
  };

  window.addEventListener("load", () => {
    window.setTimeout(hidePreloader, 250);
  });

  window.setTimeout(hidePreloader, PRELOADER_MAX_WAIT);
}

document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");

  if (header) {
    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    const revealGroups = document.querySelectorAll(
      ".news-grid, .coffee-grid, .stats-grid, .production-metrics, .contact-details"
    );

    revealGroups.forEach((group) => {
      group.classList.add("reveal-stagger");
    });

    const revealTargets = document.querySelectorAll(
      [
        ".hero-content > *",
        ".philosophy-header",
        ".philosophy-col p",
        ".stat-card",
        ".benefits-intro-inner > *",
        ".news-header",
        ".news-card",
        ".types-intro-inner > *",
        ".coffee-card",
        ".production-intro-inner > *",
        ".production-metric",
        ".production-phase",
        ".contact-intro-inner > *",
        ".contact-form-card",
        ".contact-info-card"
      ].join(", ")
    );

    revealTargets.forEach((target) => {
      target.classList.add("reveal");
    });

    document.documentElement.classList.add("js-reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach((target) => {
      revealObserver.observe(target);
    });

    window.setTimeout(() => {
      revealTargets.forEach((target) => {
        target.classList.add("is-visible");
      });
    }, 2500);
  }

  const toggleButton = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".main-nav");

  if (header && toggleButton && nav) {
    header.classList.add("js-nav-ready");

    const setMenuState = (isOpen) => {
      toggleButton.setAttribute("aria-expanded", String(isOpen));
      toggleButton.setAttribute(
        "aria-label",
        isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
      );
      nav.classList.toggle("is-open", isOpen);
    };

    toggleButton.addEventListener("click", () => {
      const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";
      setMenuState(!isExpanded);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (window.innerWidth < 768) {
          setMenuState(false);
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggleButton.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
        toggleButton.focus();
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");

  if (contactForm && feedback) {
    const emailInput = document.getElementById("contact-email");
    const subjectInput = document.getElementById("contact-subject");
    const messageInput = document.getElementById("contact-message");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const showFeedback = (text, type) => {
      feedback.textContent = text;
      feedback.className = `form-feedback ${type === "error" ? "is-error" : "is-success"}`;
      feedback.hidden = false;
    };

    const clearInvalidStates = () => {
      [emailInput, subjectInput, messageInput].forEach((field) => {
        if (field) {
          field.classList.remove("is-invalid");
        }
      });
    };

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      clearInvalidStates();

      const emailValue = emailInput ? emailInput.value.trim() : "";
      const subjectValue = subjectInput ? subjectInput.value.trim() : "";
      const messageValue = messageInput ? messageInput.value.trim() : "";

      if (!emailValue || !emailPattern.test(emailValue)) {
        if (emailInput) {
          emailInput.classList.add("is-invalid");
          emailInput.focus();
        }
        showFeedback("Por favor, introduce un correo electrónico válido.", "error");
        return;
      }

      if (!subjectValue) {
        if (subjectInput) {
          subjectInput.classList.add("is-invalid");
          subjectInput.focus();
        }
        showFeedback("Por favor, indica el asunto de tu consulta.", "error");
        return;
      }

      if (!messageValue) {
        if (messageInput) {
          messageInput.classList.add("is-invalid");
          messageInput.focus();
        }
        showFeedback("Por favor, escribe tu mensaje antes de enviarlo.", "error");
        return;
      }

      showFeedback("Mensaje enviado correctamente. Te responderemos antes de 24 horas.", "success");
      contactForm.reset();
    });
  }
});
