/* ==================================================
   SCAR CONTACT JAVASCRIPT
================================================== */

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

        formMessage.style.color = "#4CAF50";

        contactForm.reset();

    });

}