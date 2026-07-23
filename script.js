const galleryImages = Array.from(document.querySelectorAll('.product-grid .card-img-container img'));
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
const closeButton = document.querySelector('.lightbox-close');
const prevButton = document.querySelector('.lightbox-prev');
const nextButton = document.querySelector('.lightbox-next');

let currentIndex = 0;
let touchStartX = null;

function showImage(index) {
    if (!galleryImages.length) return;
    currentIndex = (index + galleryImages.length) % galleryImages.length;
    const image = galleryImages[currentIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
}

function openLightbox(index) {
    showImage(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.src = '';
    document.body.style.overflow = '';
}

function showNext() {
    showImage(currentIndex + 1);
}

function showPrev() {
    showImage(currentIndex - 1);
}

galleryImages.forEach((image, index) => {
    image.addEventListener('click', () => openLightbox(index));
});

closeButton.addEventListener('click', closeLightbox);
nextButton.addEventListener('click', showNext);
prevButton.addEventListener('click', showPrev);

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('is-open')) return;

    if (event.key === 'Escape') {
        closeLightbox();
    } else if (event.key === 'ArrowRight') {
        showNext();
    } else if (event.key === 'ArrowLeft') {
        showPrev();
    }
});

lightbox.addEventListener('wheel', (event) => {
    if (!lightbox.classList.contains('is-open')) return;
    event.preventDefault();
    if (event.deltaY > 0) {
        showNext();
    } else {
        showPrev();
    }
}, { passive: false });

lightbox.addEventListener('touchstart', (event) => {
    touchStartX = event.changedTouches[0].clientX;
}, { passive: true });

lightbox.addEventListener('touchend', (event) => {
    if (touchStartX === null) return;

    const touchEndX = event.changedTouches[0].clientX;
    const deltaX = touchStartX - touchEndX;

    if (Math.abs(deltaX) > 45) {
        if (deltaX > 0) {
            showNext();
        } else {
            showPrev();
        }
    }

    touchStartX = null;
}, { passive: true });
