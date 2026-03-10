// Select all gallery images
const images = document.querySelectorAll(".gallery img");

// Select lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

// Track current image index
let currentIndex = 0;

// Open lightbox when image is clicked
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    showImage();
  });
});

// Function to show image in lightbox
function showImage() {
  lightbox.style.display = "flex";
  lightboxImg.src = images[currentIndex].src;
}

// Next button
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % images.length;
  showImage();
});

// Previous button
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage();
});

// Close lightbox
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Close lightbox when clicking outside image
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});
document.addEventListener("keydown", (e) => {
  if (lightbox.style.display === "flex") {

    if (e.key === "ArrowRight") {
      currentIndex = (currentIndex + 1) % images.length;
      lightboxImg.src = images[currentIndex].src;
    }

    if (e.key === "ArrowLeft") {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      lightboxImg.src = images[currentIndex].src;
    }

    if (e.key === "Escape") {
      lightbox.style.display = "none";
    }
  }
});
function filterImages(category) {
  const images = document.querySelectorAll(".gallery img");

  images.forEach(img => {
    if (category === "all" || img.getAttribute("data-category") === category) {
      img.style.display = "block";
    } else {
      img.style.display = "none";
    }
  });
}