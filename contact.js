
/* SCAR CONTACT JAVASCRIPT */

// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        const isOpen = navLinks.classList.toggle("show");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    navLinks.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });
}


// CONTACT FORM

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        formMessage.textContent =
            "Thank you, " + name +
            "! Your message has been received.";

        formMessage.style.color = "green";

        contactForm.reset();

    });

}
