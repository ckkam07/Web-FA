// allcar.js
// Shows all the cars on allcar.html, and does the search, sort and brand filter.


// ---------- car data ----------
// page = the detail page to open, photos = number of photos on that page
const cars = [
  { year: 2025, brand: "Porsche", name: "Porsche 911 4.0 GT3 Coupe - TRACK SPEC, FULL CARBON", price: 1150000, image: "911f.png", photos: 5, page: "car8.html" },
  { year: 2022, brand: "BMW", name: "BMW M4 3.0 Competition - BMW PREMIUM SELECTION", price: 488800, image: "bmw-front.png", photos: 5, page: "car1.html" },
  { year: 2025, brand: "Cadillac", name: "Cadillac 2.0 CT5 - RARE UNIT, BOSE", price: 275000, image: "CT5F.png", photos: 5, page: "car7.html" },
  { year: 2022, brand: "Lexus", name: "Lexus IS350 3.5 F Sport - 5 YEARS WARRANTY, LOW MILEAGE", price: 300000, image: "IS-f.png", photos: 6, page: "car4.html" },
  { year: 2023, brand: "Toyota", name: "Toyota Land Cruiser 300 ZX SUV - MODELLISTA, 360 CAM", price: 450000, image: "LC-f.png", photos: 6, page: "car2.html" },
  { year: 2025, brand: "Audi", name: "Audi RS Q8 4.0 - CERAMIC BRAKE - B&O SOUND", price: 1000000, image: "Q8F.jpg", photos: 5, page: "car6.html" },
  { year: 2023, brand: "Land Rover", name: "Land Rover Defender 90 2.0 P300 - WHITE STEEL WHEELS", price: 380000, image: "RRD-f.png", photos: 5, page: "car3.html" },
  { year: 2025, brand: "Mercedes-Benz", name: "Mercedes-Benz S 450 3.0 L AMG Line - REAR EXECUTIVE SEAT", price: 820000, image: "SF.png", photos: 5, page: "car5.html" }
];

// same text on every card
const dealerText = "SCAR AUTOMOTIVE RECOND SDN BHD - Your Trusted Car Dealer AWARDED PLATINUM BANK DEALER...";

// camera icon for the photo count
const cameraIcon =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
  '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>' +
  '<circle cx="12" cy="13" r="4"></circle></svg>';


// ---------- get the elements from the page ----------
const carList = document.getElementById("carList");
const searchBox = document.getElementById("searchBox");
const sortBox = document.getElementById("sortBox");
const brandList = document.getElementById("brandList");
const resetBtn = document.getElementById("resetBtn");


// ---------- show the cars ----------
function showCars(list) {
  let html = "";

  for (let i = 0; i < list.length; i++) {
    const car = list[i];
    const title = car.year + " " + car.name;

    // the picture, the name and "View details" open the car page
    html +=
      '<div class="car-card">' +
        '<a href="' + car.page + '" class="img-box">' +
          '<img src="' + car.image + '" alt="' + title + '">' +
          '<span class="photo-count">' + cameraIcon + car.photos + '</span>' +
          '<span class="tag">Recon</span>' +
        '</a>' +
        '<div class="car-info">' +
          '<h2 class="car-name"><a href="' + car.page + '">' + title + '</a></h2>' +
          '<p class="car-desc">' + dealerText + '</p>' +
        '</div>' +
        '<div class="card-side">' +
          '<p class="car-price"><span class="rm">RM</span> ' + car.price.toLocaleString("en-MY") + '</p>' +
          '<a href="' + car.page + '" class="view-btn">View details</a>' +
        '</div>' +
      '</div>';
  }

  if (list.length === 0) {
    html = '<p class="car-desc">No cars found.</p>';
  }

  carList.innerHTML = html;
}


// ---------- make one checkbox for each brand ----------
function showBrands() {
  // get each brand only once
  const brands = [];
  cars.forEach(function (car) {
    if (!brands.includes(car.brand)) {
      brands.push(car.brand);
    }
  });
  brands.sort();

  let html = "";
  brands.forEach(function (brand) {
    html +=
      '<label class="brand">' +
        '<input type="checkbox" value="' + brand + '">' +
        brand +
      '</label>';
  });

  brandList.innerHTML = html;
}


// ---------- search + brand filter + sort ----------
function updateList() {
  const keyword = searchBox.value.trim().toLowerCase();

  // brands that are ticked
  const ticked = [];
  brandList.querySelectorAll("input:checked").forEach(function (box) {
    ticked.push(box.value);
  });

  // keep the cars that match the search and the ticked brands
  // (no brand ticked = show all brands)
  const result = cars.filter(function (car) {
    const title = (car.year + " " + car.name).toLowerCase();
    const matchSearch = title.includes(keyword);
    const matchBrand = ticked.length === 0 || ticked.includes(car.brand);
    return matchSearch && matchBrand;
  });

  // sort by name or price (the year is not part of the name, so it is not sorted by year)
  if (sortBox.value === "az") {
    result.sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  } else if (sortBox.value === "za") {
    result.sort(function (a, b) {
      return b.name.localeCompare(a.name);
    });
  } else if (sortBox.value === "low") {
    result.sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sortBox.value === "high") {
    result.sort(function (a, b) {
      return b.price - a.price;
    });
  }

  showCars(result);
}


// ---------- start ----------
showBrands();
showCars(cars);

// update the list every time the user types, changes sort, or ticks a brand
searchBox.addEventListener("input", updateList);
sortBox.addEventListener("change", updateList);
brandList.addEventListener("change", updateList);

// reset button: clear everything and show all cars again
resetBtn.addEventListener("click", function () {
  searchBox.value = "";
  sortBox.value = "default";
  brandList.querySelectorAll("input").forEach(function (box) {
    box.checked = false;
  });
  showCars(cars);
});
