// car.js
// Picture slider and tabs for the car pages (car1.html to car8.html).
// The same file works for every car because it reads the pictures from the page.


// ---------- picture slider ----------
let current = 0; // number of the picture that is showing now

// show picture number "index"
function setSlide(index) {
  const smallImgs = document.querySelectorAll(".small-img");
  current = index;

  // the big picture uses the same file as the small one
  document.getElementById("mainImg").src = smallImgs[current].src;

  // red border only on the selected small picture
  smallImgs.forEach(function (img, i) {
    if (i === current) {
      img.classList.add("active");
    } else {
      img.classList.remove("active");
    }
  });
}

// arrow buttons: step is -1 (left) or 1 (right)
function changeSlide(step) {
  const total = document.querySelectorAll(".small-img").length;
  let next = current + step;

  // go round: after the last picture go back to the first one
  if (next >= total) {
    next = 0;
  }
  if (next < 0) {
    next = total - 1;
  }

  setSlide(next);
}


// ---------- tabs (Overview / Features / Inspection) ----------
// button = the tab that was clicked, tabId = id of the text to show
function openTab(button, tabId) {
  // hide everything first
  document.querySelectorAll(".tab-btn").forEach(function (btn) {
    btn.classList.remove("active");
  });
  document.querySelectorAll(".tab-content").forEach(function (text) {
    text.classList.remove("active");
  });

  // then show the one that was clicked
  button.classList.add("active");
  document.getElementById(tabId).classList.add("active");
}
