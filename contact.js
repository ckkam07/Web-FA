// contact.js
// Contact form: check the form, then show a thank you message.
// (No email is really sent, the message only shows on the page.)

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const message = document.getElementById("message").value.trim();

  // take out spaces, - and +, then it must be 9 to 13 numbers
  const phone = document.getElementById("phone").value.replaceAll(" ", "").replaceAll("-", "").replaceAll("+", "");

  // check the form, "" = everything is correct
  let error = "";
  if (name.length < 2) {
    error = "Please enter your name.";
  } else if (!/^[0-9]{9,13}$/.test(phone)) {
    error = "Please enter a correct phone number, like 012-345 6789.";
  } else if (message.length < 10) {
    error = "Please write at least 10 characters in your message.";
  }

  if (error !== "") {
    formMessage.textContent = error;
    formMessage.classList.add("error");
    return;
  }

  formMessage.classList.remove("error");
  formMessage.textContent = "Thank you, " + name + "! Your message has been received.";

  // clear all the boxes
  contactForm.reset();
});
