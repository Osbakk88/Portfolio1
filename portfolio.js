// Mobile navigation

document.documentElement.classList.add("js-enabled");

const menuButton = document.querySelector(".menu-toggle");
const siteLinks = document.querySelector(".site-links");

function closeMenu() {
  if (!menuButton || !siteLinks) {
    return;
  }

  siteLinks.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

if (menuButton && siteLinks) {
  menuButton.addEventListener("click", () => {
    const isOpen = siteLinks.classList.toggle("is-open");

    menuButton.setAttribute("aria-expanded", String(isOpen));

    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  const navigationLinks = siteLinks.querySelectorAll("a");

  navigationLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && siteLinks.classList.contains("is-open")) {
      closeMenu();
      menuButton.focus();
    }
  });
}

// Scroll animations

const animatedElements = document.querySelectorAll(
  ".project-card, .skill-card, .testimonial-card, .about-section p"
);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observerOptions = {
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animatedElements.forEach((element) => {
    element.classList.add("reveal-ready");
    observer.observe(element);
  });
}

// Automatic footer year

const yearElements = document.querySelectorAll(".current-year");
const currentYear = new Date().getFullYear();

yearElements.forEach((element) => {
  element.textContent = currentYear;
});
