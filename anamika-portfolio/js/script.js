// ANAMIKA SABU — portfolio interactions (vanilla JavaScript)

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Typing effect: the words describe areas a beginner might explore.
const typingText = document.getElementById("typingText");
const words = ["computer science", "web development", "creative technology", "problem-solving"];
let wordIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeWords() {
  const currentWord = words[wordIndex];
  typingText.textContent = currentWord.substring(0, characterIndex);

  if (!deleting && characterIndex < currentWord.length) {
    characterIndex++;
    setTimeout(typeWords, 85);
  } else if (deleting && characterIndex > 0) {
    characterIndex--;
    setTimeout(typeWords, 42);
  } else {
    deleting = !deleting;
    if (!deleting) wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeWords, deleting ? 1100 : 250);
  }
}
typeWords();

// Reveal elements as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach((section) => sectionObserver.observe(section));

// Dark / light theme toggle. The default theme is the requested deep navy.
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightMode = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightMode ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightMode ? "Switch to dark theme" : "Switch to light theme");
});

// Back-to-top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Contact form: validate locally only. No server or email is connected.
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const requiredFields = [...contactForm.querySelectorAll("[required]")];
  let isValid = true;

  requiredFields.forEach((field) => {
    const empty = field.value.trim() === "";
    const invalidEmail = field.type === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim());
    const fieldIsInvalid = empty || invalidEmail;
    field.classList.toggle("invalid", fieldIsInvalid);
    if (fieldIsInvalid) isValid = false;
  });

  if (!isValid) {
    formMessage.textContent = "Please complete every field and enter a valid email address.";
    formMessage.className = "form-message error";
    return;
  }

  formMessage.textContent = "Looks good! This demo does not send messages. Connect a backend or form service to receive submissions.";
  formMessage.className = "form-message success";
  contactForm.reset();
  requiredFields.forEach((field) => field.classList.remove("invalid"));
});

// Remove an input's error styling as soon as the user edits it.
contactForm.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("input", () => field.classList.remove("invalid"));
});

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();

// Placeholder links should not jump to the top of the page.
// Replace href="#" with a real URL when you add proof, certificates or repositories.
document.querySelectorAll(".placeholder-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (link.getAttribute("href") === "#") {
      event.preventDefault();
      const oldText = link.textContent;
      link.textContent = "Add your link here";
      setTimeout(() => { link.textContent = oldText; }, 1600);
    }
  });
});
