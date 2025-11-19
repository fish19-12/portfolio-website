// script.js - mobile menu, form validation, small UI polish

// Mobile menu toggle
const mobileBtn = document.getElementById("mobileBtn");
const mobileNav = document.getElementById("mobileNav");
if (mobileBtn && mobileNav) {
  mobileBtn.addEventListener("click", () => {
    mobileNav.classList.toggle("hidden");
  });
}

// Set year in footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Form validation
const form = document.getElementById("contactForm");
if (form) {
  const nameEl = document.getElementById("name");
  const emailEl = document.getElementById("email");
  const messageEl = document.getElementById("message");

  const errName = document.getElementById("errName");
  const errEmail = document.getElementById("errEmail");
  const errMessage = document.getElementById("errMessage");
  const formStatus = document.getElementById("formStatus");

  function validEmail(email) {
    // small but practical regex for demo purposes
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;

    if (!nameEl.value || nameEl.value.trim().length < 2) {
      errName.classList.remove("hidden");
      ok = false;
    } else {
      errName.classList.add("hidden");
    }

    if (!validEmail(emailEl.value)) {
      errEmail.classList.remove("hidden");
      ok = false;
    } else {
      errEmail.classList.add("hidden");
    }

    if (!messageEl.value || messageEl.value.trim().length < 10) {
      errMessage.classList.remove("hidden");
      ok = false;
    } else {
      errMessage.classList.add("hidden");
    }

    if (!ok) return;

    // Demo behavior: show success message (replace with fetch POST to backend if available)
    formStatus.classList.remove("hidden");
    formStatus.textContent = "Thanks! Your message is validated (demo).";

    // subtle success micro-animation
    formStatus.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 });

    // clear after a short delay
    setTimeout(() => {
      form.reset();
      formStatus.classList.add("hidden");
    }, 1600);
  });
}

// Add small intersection observer to animate project cards when they enter viewport
const cards = document.querySelectorAll(".group, .project-card, article");
if ("IntersectionObserver" in window && cards.length) {
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("animate-slideUp");
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  cards.forEach((c) => obs.observe(c));
}
