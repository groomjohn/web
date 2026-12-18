(() => {
    // Sticky nav elevation on scroll
    const nav = document.querySelector('.site-nav');
    if (nav) {
        const syncNav = () => {
            nav.classList.toggle('is-scrolled', window.scrollY > 18);
        };
        syncNav();
        window.addEventListener('scroll', syncNav, { passive: true });
    }

    // Accessible photo lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const triggers = Array.from(document.querySelectorAll('[data-lightbox-src]'));

    if (!lightbox || !lightboxImage || triggers.length === 0) return;

    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-nav--prev');
    const nextBtn = lightbox.querySelector('.lightbox-nav--next');
    let currentIndex = 0;
    let lastFocused = null;

    const showSlide = (index) => {
        currentIndex = (index + triggers.length) % triggers.length;
        const trigger = triggers[currentIndex];
        lightboxImage.src = trigger.getAttribute('data-lightbox-src') || '';
        lightboxImage.alt = trigger.getAttribute('data-lightbox-alt') || '';
    };

    const openLightbox = (index, opener) => {
        lastFocused = opener || null;
        showSlide(index);
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden';
        if (closeBtn) closeBtn.focus();
    };

    const closeLightbox = () => {
        lightbox.hidden = true;
        document.body.style.overflow = '';
        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }
    };

    triggers.forEach((trigger, index) => {
        trigger.addEventListener('click', () => openLightbox(index, trigger));
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIndex + 1));

    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', (event) => {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') closeLightbox();
        if (event.key === 'ArrowLeft') showSlide(currentIndex - 1);
        if (event.key === 'ArrowRight') showSlide(currentIndex + 1);
    });
})();
