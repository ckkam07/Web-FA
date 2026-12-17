// contact.js
// Contact form: check the form, then show a thank you message.
// (No email is really sent, the message only shows on the page.)

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();

  formMessage.textContent = "Thank you, " + name + "! Your message has been received.";

  // clear all the boxes
  contactForm.reset();
});
