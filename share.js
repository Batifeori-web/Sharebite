// ===== SHAREBITE MAIN SCRIPT =====

// 1️⃣ TOGGLE NAVIGATION MENU (for mobile)
const navToggle = document.createElement("button");
navToggle.classList.add("nav-toggle");
navToggle.innerHTML = "☰"; // hamburger icon
document.querySelector(".nav-link").prepend(navToggle);

const navLinks = document.querySelector(".nav-link");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  navToggle.classList.toggle("open");
});

// Optional: Close menu when a link is clicked (on mobile)
document.querySelectorAll(".nav-link a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    navToggle.classList.remove("open");
  });
});


// 2️⃣ STICKY HEADER ON SCROLL
window.addEventListener("scroll", () => {
  const header = document.querySelector(".main-header");
  if (window.scrollY > 50) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});


// 3️⃣ SMOOTH SCROLLING FOR NAV LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});


// 4️⃣ BUTTON CLICK ANIMATION (optional)
const buttons = document.querySelectorAll(".visit-btn");

buttons.forEach(button => {
  button.addEventListener("click", (e) => {
    button.classList.add("clicked");
    setTimeout(() => button.classList.remove("clicked"), 300);
  });
});
