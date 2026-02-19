class ImageGallery {
    constructor() {
        this.galleryItems = document.querySelectorAll('.gallery-item');
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.lightbox = document.getElementById('lightbox');
        this.lightboxImg = document.getElementById('lightboxImg');
        this.lightboxTitle = document.getElementById('lightboxTitle');
        this.lightboxDesc = document.getElementById('lightboxDesc');
        this.currentImageIndex = 0;
        this.filteredItems = [...this.galleryItems];
        
        this.init();
    }
    init() {
        this.setupEventListeners();
        this.preloadImages();
    }

    setupEventListeners() {
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', (e) => this.filterImages(e.target.dataset.filter));
        });
        this.galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => this.openLightbox(index));
        });
        document.querySelector('.close').addEventListener('click', () => this.closeLightbox());
        document.getElementById('prevBtn').addEventListener('click', () => this.previousImage());
        document.getElementById('nextBtn').addEventListener('click', () => this.nextImage());
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        this.lightbox.addEventListener('click', (e) => {
            if (e.target === this.lightbox) this.closeLightbox();
        });
        this.setupTouchEvents();
    }
    filterImages(category) {
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-filter="${category}"]`).classList.add('active');
        this.galleryItems.forEach((item, index) => {
            const itemCategory = item.dataset.category;
            const shouldShow = category === 'all' || itemCategory === category;
             if (shouldShow) {
                item.classList.remove('hidden');
                setTimeout(() => item.classList.add('fade-in'), index * 100);
            } else {
                item.classList.add('hidden');
                item.classList.remove('fade-in');
            }
        });
        this.filteredItems = [...this.galleryItems].filter(item => 
            !item.classList.contains('hidden')
        );
    }
    openLightbox(index) {
        const clickedItem = this.galleryItems[index];
        this.currentImageIndex = this.filteredItems.indexOf(clickedItem);
        this.updateLightboxContent();
        this.lightbox.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
    closeLightbox() {
        this.lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    updateLightboxContent() {
        const currentItem = this.filteredItems[this.currentImageIndex];
        const img = currentItem.querySelector('img');
        const overlay = currentItem.querySelector('.overlay');
        
        this.lightboxImg.src = img.src;
        this.lightboxImg.alt = img.alt;
        this.lightboxTitle.textContent = overlay.querySelector('h3').textContent;
        this.lightboxDesc.textContent = overlay.querySelector('p').textContent;
    }
    previousImage() {
        this.currentImageIndex = this.currentImageIndex > 0 
            ? this.currentImageIndex - 1 
            : this.filteredItems.length - 1;
        this.updateLightboxContent();
    }

    nextImage() {
        this.currentImageIndex = this.currentImageIndex < this.filteredItems.length - 1 
            ? this.currentImageIndex + 1 
            : 0;
        this.updateLightboxContent();
    }
    handleKeyboard(e) {
        if (this.lightbox.style.display === 'block') {
            switch(e.key) {
                case 'Escape':
                    this.closeLightbox();
                    break;
                case 'ArrowLeft':
                    this.previousImage();
                    break;
                case 'ArrowRight':
                    this.nextImage();
                    break;
            }
        }
    }
    setupTouchEvents() {
        let startX = 0;
        let endX = 0;
        this.lightbox.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        this.lightbox.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe();
        });

        const handleSwipe = () => {
            const swipeThreshold = 50;
            const diff = startX - endX;
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    this.nextImage();
                } else {
                    this.previousImage();
                }
            }
        };
        this.handleSwipe = handleSwipe;
    }
    preloadImages() {
        this.galleryItems.forEach(item => {
            const img = item.querySelector('img');
            const preloadImg = new Image();
            preloadImg.src = img.src;
        });
    }
}
class LazyLoader {
    constructor() {
        this.images = document.querySelectorAll('img[loading="lazy"]');
        this.imageObserver = null;
        this.init();
    }
    init() {
        if ('IntersectionObserver' in window) {
            this.imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.classList.add('fade-in');
                        this.imageObserver.unobserve(img);
                    }
                });
            });

            this.images.forEach(img => this.imageObserver.observe(img));
        }
    }
}
class PerformanceOptimizer {
    constructor() {
        this.init();
    }
    init() {
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                this.handleResize();
            }, 250);
        });
    }
    handleResize() {
        const gallery = document.querySelector('.gallery');
        gallery.style.opacity = '0.8';
        setTimeout(() => {
            gallery.style.opacity = '1';
        }, 100);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    new ImageGallery();
    new LazyLoader();
    new PerformanceOptimizer();
    document.body.classList.add('loaded');
});
document.documentElement.style.scrollBehavior = 'smooth';