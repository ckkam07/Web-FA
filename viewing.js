// viewing.js
// Book a viewing: the user picks a car, a showroom, a date and a time.
// The user must log in first. Each member has their own list of bookings,
// saved in localStorage, so it is still there on the next page.
// This file is on every page because of the number in the navigation bar.
//
// One booking looks like this:
// { car: "car1.html", showroom: "Puchong", date: "2027-01-05", time: "2:00 PM", name: "Ali" }

const whatsappNumber = "60122785972";

// page = the detail page of the car, it is also used as the id
const viewingCars = [
  { page: "car1.html", name: "BMW M4 Competition", image: "bmw-front.png" },
  { page: "car2.html", name: "Toyota Land Cruiser 300 ZX", image: "LC-f.png" },
  { page: "car3.html", name: "Land Rover Defender 90", image: "RRD-f.png" },
  { page: "car4.html", name: "Lexus IS350 F Sport", image: "IS-f.png" },
  { page: "car5.html", name: "Mercedes-Benz S 450", image: "SF.png" },
  { page: "car6.html", name: "Audi RS Q8", image: "Q8F.jpg" },
  { page: "car7.html", name: "Cadillac CT5", image: "CT5F.png" },
  { page: "car8.html", name: "Porsche 911 GT3", image: "911f.png" }
];


// ---------- read and save the bookings ----------
// email of the member who is logged in, null = not logged in
const memberEmail = localStorage.getItem("scarLoggedIn");

// the email is part of the key, so members cannot see each other's bookings
const bookingKey = "scarBookings-" + memberEmail;

function getBookings() {
  if (memberEmail === null) {
    return [];
  }
  return JSON.parse(localStorage.getItem(bookingKey)) || [];
}

function saveBookings(bookings) {
  localStorage.setItem(bookingKey, JSON.stringify(bookings));
  showCount();
}

// number in the navigation bar
function showCount() {
  document.getElementById("viewingCount").textContent = getBookings().length;
}

// find a car by its page, for example "car1.html"
function findCar(page) {
  return viewingCars.find(function (car) {
    return car.page === page;
  });
}

// "2027-01-05" -> "Tue, 5 Jan 2027"
function formatDate(date) {
  return new Date(date + "T00:00").toLocaleDateString("en-GB", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
}


// ---------- start ----------
document.addEventListener("DOMContentLoaded", function () {
  showCount();

  const form = document.getElementById("viewingForm");
  if (form === null) {
    return; // not on viewing.html
  }

  const carInput = document.getElementById("viewCar");
  const showroomInput = document.getElementById("viewShowroom");
  const dateInput = document.getElementById("viewDate");
  const timeInput = document.getElementById("viewTime");
  const nameInput = document.getElementById("viewName");
  const carImg = document.getElementById("carImg");
  const formError = document.getElementById("formError");
  const saveBtn = document.getElementById("saveBtn");
  const bookingList = document.getElementById("bookingList");

  let editIndex = -1; // the booking that is being changed, -1 = a new booking


  // ---------- car list and picture ----------
  viewingCars.forEach(function (car) {
    const option = document.createElement("option");
    option.value = car.page;
    option.textContent = car.name;
    carInput.appendChild(option);
  });

  function showCarPicture() {
    const car = findCar(carInput.value);
    carImg.src = car.image;
    carImg.alt = car.name;
  }

  carInput.addEventListener("change", showCarPicture);

  // the button on a car page opens viewing.html?car=car1.html
  const carFromLink = new URLSearchParams(window.location.search).get("car");
  if (findCar(carFromLink)) {
    carInput.value = carFromLink;
  }
  showCarPicture();


  // ---------- not logged in: show the login box, not the form ----------
  if (memberEmail === null) {
    form.hidden = true;
    document.getElementById("loginBox").hidden = false;
    document.getElementById("myViewings").hidden = true;

    // auth.js opens this page again after the login, with the same car
    document.getElementById("loginLink").addEventListener("click", function () {
      sessionStorage.setItem("scarNextPage", "viewing.html?car=" + carInput.value);
    });
    return;
  }

  // fill in the member's name
  nameInput.value = localStorage.getItem("scarMemberName") || "";


  // ---------- check the form ----------
  // gives back the error text, or "" if everything is correct
  function checkForm() {
    if (nameInput.value.trim() === "") {
      return "Please enter your name.";
    }
    if (dateInput.value === "") {
      return "Please choose a date.";
    }

    const day = new Date(dateInput.value + "T00:00");
    if (day <= new Date()) {
      return "Please choose a date from tomorrow onwards.";
    }
    if (day.getDay() === 0) { // 0 = Sunday
      return "We are closed on Sunday. Please choose another day.";
    }

    // the user cannot be at two viewings at the same time
    const sameTime = getBookings().some(function (booking, i) {
      return i !== editIndex && booking.date === dateInput.value && booking.time === timeInput.value;
    });
    if (sameTime) {
      return "You already have a viewing at this date and time.";
    }

    return "";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop the page from reloading

    formError.textContent = checkForm();
    if (formError.textContent !== "") {
      return;
    }

    const bookings = getBookings();
    const booking = {
      car: carInput.value,
      showroom: showroomInput.value,
      date: dateInput.value,
      time: timeInput.value,
      name: nameInput.value.trim()
    };

    if (editIndex === -1) {
      bookings.push(booking);
    } else {
      bookings[editIndex] = booking;
    }

    saveBookings(bookings);
    editIndex = -1;
    saveBtn.textContent = "Book Viewing";
    dateInput.value = "";
    showBookings();
  });


  // ---------- show the bookings ----------
  // WhatsApp link with the message already typed
  function makeWhatsappLink(booking) {
    const text = "Hi SCAR, I would like to view the " + findCar(booking.car).name +
      " at your " + booking.showroom + " showroom on " + formatDate(booking.date) +
      ", " + booking.time + ". My name is " + booking.name + ".";

    return "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);
  }

  function showBookings() {
    const bookings = getBookings();
    let html = "";

    bookings.forEach(function (booking, i) {
      const car = findCar(booking.car);

      // data-index = position of the booking in the list
      html +=
        '<li class="booking">' +
          '<img src="' + car.image + '" alt="' + car.name + '">' +
          '<div>' +
            '<h3>' + car.name + '</h3>' +
            '<p>' + formatDate(booking.date) + ', ' + booking.time + '</p>' +
            '<p>' + booking.showroom + ' showroom</p>' +
          '</div>' +
          '<div class="booking-btns">' +
            '<a href="' + makeWhatsappLink(booking) + '" target="_blank" class="send-btn">Send to WhatsApp</a>' +
            '<button type="button" class="change-btn" data-index="' + i + '">Change</button>' +
            '<button type="button" class="cancel-btn" data-index="' + i + '">Cancel</button>' +
          '</div>' +
        '</li>';
    });

    if (bookings.length === 0) {
      html = '<li class="no-booking">You have no viewings yet.</li>';
    }

    bookingList.innerHTML = html;
  }

  // one click event for all the Change and Cancel buttons
  bookingList.addEventListener("click", function (e) {
    const index = Number(e.target.dataset.index);
    const bookings = getBookings();

    // put the booking back into the form
    if (e.target.classList.contains("change-btn")) {
      const booking = bookings[index];
      editIndex = index;
      carInput.value = booking.car;
      showroomInput.value = booking.showroom;
      dateInput.value = booking.date;
      timeInput.value = booking.time;
      nameInput.value = booking.name;
      saveBtn.textContent = "Save Changes";
      formError.textContent = "";
      showCarPicture();
      dateInput.focus();
    }

    if (e.target.classList.contains("cancel-btn") && confirm("Cancel this viewing?")) {
      bookings.splice(index, 1); // take out 1 booking at this position
      saveBookings(bookings);
      showBookings();

      // the form may still be changing an old booking, start again
      editIndex = -1;
      saveBtn.textContent = "Book Viewing";
    }
  });

  showBookings();
});
