// Week 3: Interactive features for Pragathi's portfolio

// 1. Dark/light mode toggle
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeToggle.textContent = "☀️ Light mode";
  themeToggle.setAttribute("aria-pressed", "true");
  themeToggle.setAttribute("aria-label", "Switch to light mode");
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-theme");
  themeToggle.textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

// 2. Contact form validation
const contactForm = document.querySelector(".contact-form");
const emailInput = document.getElementById("email");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email === "") {
    showFormMessage("Please enter your email address.", "error");
    emailInput.focus();
    return;
  }

  if (!emailPattern.test(email)) {
    showFormMessage("Please enter a valid email address.", "error");
    emailInput.focus();
    return;
  }

  showFormMessage("Your details look valid. The demo form is ready!", "success");
  contactForm.reset();
});

function showFormMessage(message, type) {
  formFeedback.textContent = message;
  formFeedback.className = `form-feedback ${type}`;
}

// 3. Back-to-top button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 250);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
