// Thème clair / sombre
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
setTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// Menu mobile
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(link =>
  link.addEventListener("click", () => navLinks.classList.remove("open"))
);

// Effet machine à écrire
const words = ["Front-end", "Back-end", "Créative", "Passionnée"];
const typed = document.getElementById("typed");
let wordIndex = 0, charIndex = 0, deleting = false;

function typeLoop() {
  const word = words[wordIndex];
  typed.textContent = word.slice(0, charIndex);

  if (!deleting && charIndex < word.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else if (!deleting) { deleting = true; return setTimeout(typeLoop, 1400); }
  else { deleting = false; wordIndex = (wordIndex + 1) % words.length; }

  setTimeout(typeLoop, deleting ? 60 : 110);
}
typeLoop();

// Apparition des sections au scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// Lien actif dans le menu
const sections = document.querySelectorAll("main section[id]");
window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navLinks.querySelectorAll("a").forEach(a => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

// Formulaire de contact (envoyé via Netlify Forms)
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

contactForm.addEventListener("submit", async e => {
  e.preventDefault();
  const button = contactForm.querySelector("button");
  button.disabled = true;
  formMsg.style.color = "";
  formMsg.textContent = "Envoi en cours…";

  try {
    const response = await fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(contactForm)).toString()
    });
    if (!response.ok) throw new Error(response.status);
    formMsg.textContent = "Merci ! Votre message a bien été envoyé ✨";
    contactForm.reset();
  } catch (err) {
    formMsg.style.color = "#dc2626";
    formMsg.textContent = "Oups, l'envoi a échoué. Écrivez-moi directement à myade7441@gmail.com";
  } finally {
    button.disabled = false;
  }
});

// Année du footer
document.getElementById("year").textContent = new Date().getFullYear();
