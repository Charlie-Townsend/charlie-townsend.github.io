const galleries = document.querySelectorAll('.gallery');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

const closeBtn = document.getElementById('closeBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let images = [];
let currentIndex = 0;

// Set up each gallery
galleries.forEach((gallery) => {

    const galleryImages = gallery.querySelectorAll('img');

    galleryImages.forEach((img, index) => {

        img.addEventListener('click', () => {

            images = galleryImages;
            showImage(index);

        });

    });

});

// Display selected image
function showImage(index) {

    if (images.length === 0) return;

    if (index < 0) {
        index = images.length - 1;
    }

    if (index >= images.length) {
        index = 0;
    }

    currentIndex = index;

    lightboxImg.src = images[currentIndex].src;
    lightboxImg.alt = images[currentIndex].alt;

    lightbox.classList.add('active');
}

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('active');
}

closeBtn.addEventListener('click', closeLightbox);

// Previous image
prevBtn.addEventListener('click', () => {
    showImage(currentIndex - 1);
});

// Next image
nextBtn.addEventListener('click', () => {
    showImage(currentIndex + 1);
});

// Close when clicking background
lightbox.addEventListener('click', (e) => {

    if (e.target === lightbox) {
        closeLightbox();
    }

});

// Keyboard controls
document.addEventListener('keydown', (e) => {

    if (!lightbox.classList.contains('active')) return;

    if (e.key === 'ArrowLeft') {
        showImage(currentIndex - 1);
    }

    if (e.key === 'ArrowRight') {
        showImage(currentIndex + 1);
    }

    if (e.key === 'Escape') {
        closeLightbox();
    }

});