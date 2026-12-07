const thumbs = document.querySelectorAll(".thumb");
const images = Array.from(thumbs).map(img => img.getAttribute("src"));
let currentIndex = 0;

function setSlide(index) {
    currentIndex = index;
    document.getElementById("mainImg").src = images[currentIndex];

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