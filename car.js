const images = ["bmw-front.png", "bmw-side.png", "bmw-back.png", "BMWI1.png", "BMWI2.png"];
let currentIndex = 0;

function setSlide(index) {
    currentIndex = index;
    document.getElementById("mainImg").src = images[currentIndex];

    const thumbs = document.querySelectorAll(".thumb");
    thumbs.forEach((t, i) => {
        t.classList.toggle("active", i === currentIndex);
    });
}

function changeSlide(step) {
    currentIndex = (currentIndex + step + images.length) % images.length;
    setSlide(currentIndex);
}

function openTab(event, tabId) {
    document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-text").forEach(txt => txt.classList.remove("active"));

    event.currentTarget.classList.add("active");
    document.getElementById(tabId).classList.add("active");
}