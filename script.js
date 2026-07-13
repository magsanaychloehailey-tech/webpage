// =========================
// IMAGE SLIDESHOW
// =========================

const images = [
    "images/photo1.jpg",
    "images/photo2.jpg",
    "images/photo3.jpg"
];

let currentIndex = 0;

const slide = document.getElementById("slide");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

// Show image
function showSlide(index) {
    slide.src = images[index];
}

// Next button
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showSlide(currentIndex);
});

// Previous button
prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showSlide(currentIndex);
});

// Automatic slideshow
setInterval(() => {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showSlide(currentIndex);
}, 3000);