// Get navigation elements
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Mobile menu functionality
menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  const isExpanded = navLinks.classList.contains("active");

  menuBtn.setAttribute("aria-expanded", isExpanded);
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Automatically display current year
document.getElementById("year").textContent = new Date().getFullYear();
