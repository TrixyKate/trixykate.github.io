document.addEventListener('DOMContentLoaded', function () {
    
    // Плавная прокрутка
    document.querySelectorAll('nav a[href^="#"]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ЛАЙТБОКС (УВЕЛИЧЕНИЕ ФОТО В ГАЛЕРЕЕ)
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-lightbox');

    const images = document.querySelectorAll('.clickable-img');

    images.forEach(function (img) {
        img.style.cursor = 'pointer'; 
        img.addEventListener('click', function (e) {
            e.stopPropagation(); // Останавливаем клик, чтобы карточка не сворачивалась
            lightboxImg.src = this.src; 
            lightbox.classList.add('show'); 
        });
    });

    closeBtn.addEventListener('click', function () {
        lightbox.classList.remove('show');
    });

    lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && lightbox.classList.contains('show')) {
            lightbox.classList.remove('show');
        }
    });
});