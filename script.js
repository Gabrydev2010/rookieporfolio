// TYPING ANIMATION
const title = "Frontend Developer";
const subtitle = "Building Modern Web Experiences";
const text = "I design and develop clean, scalable, and high-performance web interfaces using modern frontend technologies.";

let i = 0, j = 0, k = 0;

function typeTitle() {
  if (i < title.length) {
    document.getElementById("type-title").textContent += title[i++];
    setTimeout(typeTitle, 80);
  } else { setTimeout(typeSubtitle, 300); }
}

function typeSubtitle() {
  if (j < subtitle.length) {
    document.getElementById("type-subtitle").textContent += subtitle[j++];
    setTimeout(typeSubtitle, 80);
  } else { setTimeout(typeText, 300); }
}

function typeText() {
  if (k < text.length) {
    document.getElementById("type-text").textContent += text[k++];
    setTimeout(typeText, 30);
  }
}


window.onload = typeTitle;

// DARK/LIGHT TOGGLE
document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
  document.getElementById("themeToggle").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};

// HAMBURGER MENU
document.getElementById("hamburger").onclick = () => {
  document.getElementById("navLinks").classList.toggle("show");
};

// Back to Top button
const backToTopBtn = document.getElementById("backToTop");

// Show button when user scrolls down
window.onscroll = function () {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    backToTopBtn.style.display = "block";
  } else {
    backToTopBtn.style.display = "none";
  }
};

// Scroll smoothly to top when clicked
backToTopBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


