// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen
    ? '<i class="fa-solid fa-xmark"></i>'
    : '<i class="fa-solid fa-bars"></i>';
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
  });
});

// Rotating role text
const roleText = document.getElementById("roleText");
const roles = ["Front-end development", "Backend development", "Building practical web solutions"];
let roleIndex = 0;
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.style.opacity = "0";
    setTimeout(() => {
      roleText.textContent = roles[roleIndex];
      roleText.style.opacity = "1";
    }, 220);
  }, 2600);
}

// Reveal sections as they enter the viewport
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}

// Project filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    projectCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("filtered-out", !shouldShow);
    });
  });
});

// Project details modal
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalStack = document.getElementById("modalStack");
const modalStatus = document.getElementById("modalStatus");

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.querySelectorAll(".project-open").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".project-card");
    modalTitle.textContent = card.dataset.title;
    modalDescription.textContent = card.dataset.description;
    modalStack.textContent = card.dataset.stack;
    modalStatus.textContent = card.dataset.status;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

// Current year
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: configure these values from your EmailJS account.
const emailJsConfig = {
  serviceId: "YOUR_EMAILJS_SERVICE_ID",
  templateId: "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
};
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");
const contactSubmit = document.getElementById("contactSubmit");
const contactMessage = document.getElementById("contactMessage");

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  contactStatus.textContent = "";

  if (Object.values(emailJsConfig).some((value) => value.startsWith("YOUR_"))) {
    contactStatus.textContent = "Email sending is not configured yet. Please use WhatsApp for now.";
    contactStatus.classList.add("is-error");
    return;
  }

  if (!window.emailjs) {
    contactStatus.textContent = "The email service could not be loaded. Please try again or use WhatsApp.";
    contactStatus.classList.add("is-error");
    return;
  }

  contactSubmit.disabled = true;
  contactSubmit.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
  contactStatus.classList.remove("is-error", "is-success");

  try {
    await window.emailjs.send(emailJsConfig.serviceId, emailJsConfig.templateId, {
      from_email: document.getElementById("contactEmail").value.trim(),
      message: contactMessage.value.trim(),
      to_email: "digitallydiamond@gmail.com",
    }, { publicKey: emailJsConfig.publicKey });
    contactStatus.textContent = "Thank you! Your message has been sent successfully.";
    contactStatus.classList.add("is-success");
    contactForm.reset();
  } catch (error) {
    console.error("EmailJS contact submission failed:", error);
    contactStatus.textContent = "Your message could not be sent. Please try again or use WhatsApp.";
    contactStatus.classList.add("is-error");
  } finally {
    contactSubmit.disabled = false;
    contactSubmit.innerHTML = 'Send Message <i class="fa-regular fa-paper-plane"></i>';
  }
});

// Active navigation link while scrolling
const sections = document.querySelectorAll("main section[id], footer[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".nav-link").forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-40% 0px -50% 0px" });
  sections.forEach((section) => sectionObserver.observe(section));
}
