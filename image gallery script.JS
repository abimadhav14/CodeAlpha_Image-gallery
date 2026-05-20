// ===============================
// FILTER FUNCTION
// ===============================
function filterImages(category) {
  const images = document.querySelectorAll(".item");

  images.forEach(img => {
    if (category === "all") {
      img.style.display = "block";
    } else {
      img.style.display = img.classList.contains(category)
        ? "block"
        : "none";
    }
  });
}

// ===============================
// LIGHTBOX SETUP
// ===============================
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;

// ===============================
// GET ONLY VISIBLE IMAGES
// (important for filter system)
// ===============================
function getVisibleImages() {
  return Array.from(document.querySelectorAll(".gallery img"))
    .filter(img => img.style.display !== "none");
}

// ===============================
// OPEN LIGHTBOX ON IMAGE CLICK
// ===============================
document.querySelectorAll(".gallery img").forEach(img => {
  img.addEventListener("click", () => {
    const visibleImages = getVisibleImages();

    currentIndex = visibleImages.indexOf(img);

    lightboxImg.src = img.src;
    lightbox.style.display = "flex";
  });
});

// ===============================
// SHOW IMAGE FUNCTION
// ===============================
function showImage() {
  const visibleImages = getVisibleImages();

  if (visibleImages.length === 0) return;

  lightboxImg.src = visibleImages[currentIndex].src;
}

// ===============================
// NEXT IMAGE
// ===============================
nextBtn.addEventListener("click", () => {
  const visibleImages = getVisibleImages();

  if (visibleImages.length === 0) return;

  currentIndex = (currentIndex + 1) % visibleImages.length;
  lightboxImg.src = visibleImages[currentIndex].src;
});

// ===============================
// PREVIOUS IMAGE
// ===============================
prevBtn.addEventListener("click", () => {
  const visibleImages = getVisibleImages();

  if (visibleImages.length === 0) return;

  currentIndex =
    (currentIndex - 1 + visibleImages.length) % visibleImages.length;

  lightboxImg.src = visibleImages[currentIndex].src;
});

// ===============================
// CLOSE LIGHTBOX
// ===============================
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// ===============================
// CLOSE WHEN CLICK OUTSIDE IMAGE
// ===============================
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    lightbox.style.display = "none";
  }
});

// ===============================
// OPTIONAL: KEYBOARD SUPPORT
// ===============================
document.addEventListener("keydown", (e) => {
  const visibleImages = getVisibleImages();

  if (lightbox.style.display !== "flex") return;

  if (e.key === "ArrowRight") {
    currentIndex = (currentIndex + 1) % visibleImages.length;
    lightboxImg.src = visibleImages[currentIndex].src;
  }

  if (e.key === "ArrowLeft") {
    currentIndex =
      (currentIndex - 1 + visibleImages.length) % visibleImages.length;
    lightboxImg.src = visibleImages[currentIndex].src;
  }

  if (e.key === "Escape") {
    lightbox.style.display = "none";
  }
});