const images = ["LC-f.png", "LC-s.png", "LC-b.png", "LCI1.png", "LCI2.png", "LCI3.png"];
let currentIndex = 0;

// 切换指定照片
function setSlide(index) {
    currentIndex = index;
    document.getElementById("mainImg").src = images[currentIndex];

    const thumbs = document.querySelectorAll(".thumb");
    thumbs.forEach((t, i) => {
        t.classList.toggle("active", i === currentIndex);
    });
}

// 左右按钮切换
function changeSlide(step) {
    currentIndex = (currentIndex + step + images.length) % images.length;
    setSlide(currentIndex);
}

// 底部选项卡切换
function openTab(event, tabId) {
    document.querySelectorAll(".tab").forEach(btn => btn.classList.remove("active"));
    document.querySelectorAll(".tab-text").forEach(txt => txt.classList.remove("active"));

    event.currentTarget.classList.add("active");
    document.getElementById(tabId).classList.add("active");
}