/* =========================================================
   LOADER
========================================================= */

window.addEventListener("load", () => {

  setTimeout(() => {
    document.getElementById("loader").classList.add("hidden");
  }, 900);

});


/* =========================================================
   NAVIGATION
========================================================= */

const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

  // Navbar background on scroll
  if (window.scrollY > 50) {
    nav.classList.add("scrolled");
  } else {
    nav.classList.remove("scrolled");
  }


  // Active navigation link
  const scrollY = window.scrollY + 120;

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (
      scrollY >= sectionTop &&
      scrollY < sectionTop + sectionHeight
    ) {

      navLinks.forEach((link) => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }

      });

    }

  });

});


/* =========================================================
   SMOOTH SCROLL
========================================================= */

navLinks.forEach((link) => {

  link.addEventListener("click", function (e) {

    e.preventDefault();

    const targetId = this.getAttribute("href");
    const targetSection = document.querySelector(targetId);

    if (targetSection) {

      window.scrollTo({
        top: targetSection.offsetTop - 75,
        behavior: "smooth"
      });

    }


    // Close mobile menu
    const navbarCollapse = document.querySelector(".navbar-collapse");

    if (navbarCollapse.classList.contains("show")) {

      const bsCollapse = new bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();

    }

  });

});


/* =========================================================
   SCROLL REVEAL
========================================================= */

const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");
        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.12
  }
);

reveals.forEach((reveal) => {
  observer.observe(reveal);
});

const projectToggle = document.getElementById("projectToggle");

if (projectToggle) {
  const extraProjects = document.querySelectorAll(".project-extra");
  const projectToggleLabel = projectToggle.querySelector("span");
  const projectToggleIcon = projectToggle.querySelector("i");

  projectToggle.addEventListener("click", () => {
    const isExpanded = projectToggle.getAttribute("aria-expanded") === "true";

    extraProjects.forEach((project) => {
      project.hidden = isExpanded;
    });

    projectToggle.setAttribute("aria-expanded", String(!isExpanded));
    projectToggleLabel.textContent = isExpanded ? "Show More Projects" : "Show Less Projects";
    projectToggleIcon.classList.toggle("fa-chevron-down", isExpanded);
    projectToggleIcon.classList.toggle("fa-chevron-up", !isExpanded);
  });
}


/* =========================================================
   BACK TO TOP
========================================================= */

const backTop = document.getElementById("backTop");

window.addEventListener("scroll", () => {

  if (window.scrollY > 400) {
    backTop.classList.add("show");
  } else {
    backTop.classList.remove("show");
  }

});

backTop.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


/* =========================================================
   CONTACT FORM
========================================================= */

const EMAILJS_PUBLIC_KEY = "T9PfmZVmvknWF36wr";
const EMAILJS_SERVICE_ID = "service_8587nal";
const EMAILJS_TEMPLATE_ID = "template_s1hugmq";
const contactForm = document.getElementById("contactForm");

function setContactFormStatus(message, type) {
  const status = document.getElementById("contactFormStatus");
  status.textContent = message;
  status.classList.toggle("is-error", type === "error");
  status.classList.toggle("is-success", type === "success");
  status.hidden = false;
}

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("contactName");
    const emailInput = document.getElementById("contactEmail");
    const messageInput = document.getElementById("contactMessage");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!contactForm.reportValidity()) {
      setContactFormStatus("Please check the required fields and enter a valid email address.", "error");
      return;
    }

    if (!name || !email || !message) {
      setContactFormStatus("Please fill in all fields before sending your message.", "error");
      return;
    }

    if (
      EMAILJS_PUBLIC_KEY.startsWith("YOUR_") ||
      EMAILJS_SERVICE_ID.startsWith("YOUR_") ||
      EMAILJS_TEMPLATE_ID.startsWith("YOUR_")
    ) {
      setContactFormStatus("Email service is not configured yet. Add your EmailJS credentials in script.js.", "error");
      return;
    }

    if (!window.emailjs) {
      setContactFormStatus("Email service could not be loaded. Please try again later.", "error");
      return;
    }

    const originalButtonContent = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitButton.innerHTML = '<i class="fas fa-spinner fa-spin me-2" aria-hidden="true"></i><span>Sending...</span>';
    setContactFormStatus("Sending your message...", "sending");

    try {
      window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
      await window.emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        from_name: name,
        reply_to: email,
        message: message
      });

      contactForm.reset();
      setContactFormStatus("Your message was sent successfully. Thank you!", "success");
    } catch (error) {
      console.error("EmailJS contact form submission failed:", error);
      setContactFormStatus("Sorry, your message could not be sent. Please try again later.", "error");
    } finally {
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      submitButton.innerHTML = originalButtonContent;
    }
  });
}


/* =========================================================
   HERO TYPING EFFECT
========================================================= */

const roles = [
  "Full Stack Web Developer",
  "React.js Developer",
  "MERN Stack Developer",
  "Frontend Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

const roleElement = document.querySelector(".hero-role strong");

function typeRole() {

  const currentRole = roles[roleIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  roleElement.textContent =
    currentRole.slice(0, characterIndex);


  // Start deleting after completing the role
  if (
    !deleting &&
    characterIndex === currentRole.length
  ) {

    deleting = true;
    setTimeout(typeRole, 1400);
    return;

  }


  // Move to next role
  if (deleting && characterIndex === 0) {

    deleting = false;
    roleIndex++;

    if (roleIndex === roles.length) {
      roleIndex = 0;
    }

  }

  setTimeout(typeRole, deleting ? 45 : 90);

}

setTimeout(typeRole, 1200);
