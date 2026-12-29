const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();

const quoteForm = document.querySelector("#quoteForm");
const formError = document.querySelector("#formError");
const formFields = ["name", "phone", "email", "service", "message"];

function setFieldError(field, invalid) {
  field.setAttribute("aria-invalid", invalid ? "true" : "false");
}

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formError.textContent = "";

    const data = new FormData(quoteForm);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    const service = String(data.get("service") || "").trim();
    const message = String(data.get("message") || "").trim();

    const fields = {
      name: quoteForm.elements.name,
      phone: quoteForm.elements.phone,
      email: quoteForm.elements.email,
      service: quoteForm.elements.service,
      message: quoteForm.elements.message
    };

    let firstInvalid = null;
    const checks = [
      [fields.name, name.length >= 2],
      [fields.phone, /^[0-9+()\s-]{7,20}$/.test(phone)],
      [fields.email, !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)],
      [fields.service, service.length > 0],
      [fields.message, message.length >= 10]
    ];

    checks.forEach(([field, valid]) => {
      setFieldError(field, !valid);
      if (!valid && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) {
      formError.textContent = "Please check the highlighted fields. Complete all required details before continuing.";
      firstInvalid.focus();
      return;
    }

    const whatsappMessage = [
      "Hello Duane Electrical & Plumbing, I would like to request a quote.",
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email || "Not provided"}`,
      `Service: ${service}`,
      `Project details: ${message}`
    ].join("\n");

    const whatsappUrl = `https://wa.me/27813123669?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });

  formFields.forEach((fieldName) => {
    const field = quoteForm.elements[fieldName];
    field.addEventListener("input", () => setFieldError(field, false));
    field.addEventListener("change", () => setFieldError(field, false));
  });
}

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const serviceSelect = document.querySelector("#service");
    const requestedService = link.dataset.service;
    const option = [...serviceSelect.options].find((item) => item.text.toLowerCase() === requestedService.toLowerCase());
    if (option) serviceSelect.value = option.value;
    else if (requestedService.toLowerCase().includes("solar")) serviceSelect.value = "Solar installation";
  });
});

// Subtle reveal-on-scroll effect, with a reduced-motion fallback.
const revealTargets = document.querySelectorAll(
  ".section-heading, .service-card, .about-visual, .about-copy, .project-card, .why-list > div, .quote-panel"
);

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  revealTargets.forEach((element) => element.classList.add("reveal"));
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => observer.observe(element));
}
