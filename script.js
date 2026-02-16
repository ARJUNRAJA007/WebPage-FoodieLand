const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("navMenu");
const navOverlay = document.getElementById("navOverlay");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
  navOverlay.classList.toggle("active");
  document.body.classList.toggle("menu-open");

  hamburger.textContent = menu.classList.contains("active")
    ? "\u2715" 
    : "\u2630"; 
});

navOverlay.addEventListener("click", () => {
  menu.classList.remove("active");
  navOverlay.classList.remove("active");
  document.body.classList.remove("menu-open");

  hamburger.textContent = "\u2630";
});
