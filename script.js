
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// Mobile navigation toggle
menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const isExpanded = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isExpanded);

});

// Close menu after clicking a navigation link
document.querySelectorAll("#navMenu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});
