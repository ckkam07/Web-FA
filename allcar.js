// about.js
// Customer reviews on about.html: show the reviews, the average rating,
// the star picker, the character counter, and the form to add a review.
// New reviews are saved in localStorage so they stay after refreshing.

document.addEventListener("DOMContentLoaded", function () {

  const maxChars = 250;

  // reviews that are shown the first time (before anyone adds one)
  const startReviews = [
    {
      name: "Daniel Tan",
      car: "Purchased 2025 Porsche 911 GT3 Coupe",
      rating: 5,
      comment: "The Japan auction sheet transparency gave me complete confidence. The 2025 Porsche 911 GT3 was delivered exactly as graded with zero hidden costs."
    },
    {
      name: "Ahmad Faris",
      car: "Purchased 2022 BMW M4 Competition",
      rating: 5,
      comment: "Seamless service from port customs clearance to doorstep delivery. The sourcing team gave weekly updates throughout shipment. Highly recommended!"
    },
    {
      name: "Jason Lim",
      car: "Purchased 2025 Cadillac 2.0 CT5",
      rating: 5,
      comment: "SCAR handled the entire JPJ registration and PUSPAKOM check with total transparency. The car arrived in pristine condition. Truly premium service!"
    }
  ];


  // ---------- get the elements from the page ----------
  const reviewList = document.getElementById("reviewList");
  const averageText = document.getElementById("averageText");
  const countText = document.getElementById("countText");
  const form = document.getElementById("reviewForm");
  const nameInput = document.getElementById("reviewName");
  const carInput = document.getElementById("reviewCar");
  const textInput = document.getElementById("reviewText");
  const charCount = document.getElementById("charCount");
  const message = document.getElementById("formMessage");
  const starButtons = document.querySelectorAll(".star-btn");
  const starText = document.getElementById("starText");

  let rating = 5; // the star rating chosen in the form


  // ---------- small helper functions ----------

  // "Daniel Tan" -> "DT", "Daniel" -> "DA"
  function getInitials(name) {
    const words = name.trim().split(" ");
    if (words.length === 1) {
      return words[0].slice(0, 2).toUpperCase();
    }
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
  }

  // change < and > so that if someone types HTML code in a review,
  // it is shown as text and does not change the page
  function safeText(text) {
    return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // 4 -> four gold stars and one grey star
  function makeStars(number) {
    let html = "";
    for (let i = 1; i <= 5; i++) {
      if (i <= number) {
        html += "&#9733;";
      } else {
        html += '<span class="grey-star">&#9733;</span>';
      }
    }
    return html;
  }


  // ---------- show all the reviews ----------
  function showReviews(reviews) {
    let html = "";
    let total = 0;

    reviews.forEach(function (review) {
      total += review.rating;

      html +=
        '<div class="card review">' +
          '<div>' +
            '<div class="stars">' + makeStars(review.rating) + '</div>' +
            '<span class="bought-tag">Verified Purchase</span>' +
            '<p class="quote">&ldquo;' + safeText(review.comment) + '&rdquo;</p>' +
          '</div>' +
          '<div class="reviewer">' +
            '<div class="initials">' + safeText(getInitials(review.name)) + '</div>' +
            '<div class="reviewer-info">' +
              '<strong class="reviewer-name">' + safeText(review.name) + '</strong>' +
              '<span class="reviewer-car">' + safeText(review.car) + '</span>' +
              '<span class="verified">&#10003; Verified Sourced</span>' +
            '</div>' +
          '</div>' +
        '</div>';
    });

    reviewList.innerHTML = html;

    // average rating with 1 decimal place, e.g. 4.7
    const average = (total / reviews.length).toFixed(1);
    averageText.textContent = average + " out of 5";

    // "review" or "reviews"
    if (reviews.length === 1) {
      countText.textContent = "Based on 1 verified review";
    } else {
      countText.textContent = "Based on " + reviews.length + " verified reviews";
    }
  }


  // ---------- star picker ----------
  function setRating(number) {
    rating = number;
    starText.textContent = number + " / 5";

    // gold for the clicked star and all stars before it
    starButtons.forEach(function (button) {
      if (Number(button.dataset.value) <= number) {
        button.classList.add("on");
      } else {
        button.classList.remove("on");
      }
    });
  }

  starButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setRating(Number(button.dataset.value));
    });
  });


  // ---------- character counter ----------
  function updateCount() {
    const length = textInput.value.length;
    charCount.textContent = length + " / " + maxChars + " characters";

    charCount.classList.remove("near-limit", "full");
    if (length >= maxChars) {
      charCount.classList.add("full");
    } else if (length >= maxChars - 40) {
      charCount.classList.add("near-limit"); // last 40 characters
    }
  }

  textInput.addEventListener("input", updateCount);


  // ---------- load the reviews ----------
  // use the saved reviews if there are any, if not use the start reviews
  let reviews = JSON.parse(localStorage.getItem("scarReviews")) || startReviews;
  showReviews(reviews);


  // ---------- submit a new review ----------
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop the page from reloading

    const name = nameInput.value.trim();
    const car = carInput.value.trim();
    const comment = textInput.value.trim();

    message.textContent = "";
    message.className = "message";

    // check the form
    if (name === "") {
      message.textContent = "Please enter your name.";
      message.classList.add("error");
      nameInput.focus();
      return;
    }

    if (comment.length < 10) {
      message.textContent = "Please write at least 10 characters for your review.";
      message.classList.add("error");
      textInput.focus();
      return;
    }

    // car model is optional
    let carText = "Verified SCAR Buyer";
    if (car !== "") {
      carText = "Purchased " + car;
    }

    // add the new review to the front of the list and save it
    reviews.unshift({ name: name, car: carText, rating: rating, comment: comment });
    localStorage.setItem("scarReviews", JSON.stringify(reviews));
    showReviews(reviews);

    // clear the form
    form.reset();
    setRating(5);
    updateCount();

    message.textContent = "Thank you! Your review has been published.";
    message.classList.add("success");
  });

});
