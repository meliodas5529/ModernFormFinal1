document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружен!');

    // Плавная прокрутка для навигационных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.main-header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Индикатор прогресса прокрутки
    const scrollProgress = document.querySelector('.scroll-progress');
    
    if (scrollProgress) {
        window.addEventListener('scroll', function() {
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (window.pageYOffset / windowHeight) * 100;
            scrollProgress.style.width = scrolled + '%';
        });
    }

    // Система вкладок
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    if (tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const tabId = this.getAttribute('data-tab');
                
                // Убираем активный класс у всех вкладок и контента
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(c => c.classList.remove('active'));
                
                // Добавляем активный класс текущей вкладке и соответствующему контенту
                this.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }

    // Фильтрация портфолио
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.masonry-item');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Убираем активный класс у всех кнопок
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Добавляем активный класс текущей кнопке
                this.classList.add('active');
                
                // Фильтруем элементы портфолио
                portfolioItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Анимация появления изображений при загрузке
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Устанавливаем изображения видимыми сразу
        img.style.opacity = '1';
        
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Обработка ошибок загрузки изображений
        img.addEventListener('error', function() {
            console.log('Ошибка загрузки изображения:', this.src);
            // Можно установить заглушку
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjMzMzIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7QotC+0LHQtSA8L3RleHQ+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIGZpbGw9IiM2NjYiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIxLjNlbSI+0J/QvtC70YzQt9C+0LLQsNGC0LXQu9GMPC90ZXh0Pjwvc3ZnPg==';
        });
    });

    // Параллакс эффект для фона
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.grid-background');
        
        parallaxElements.forEach(el => {
            const speed = 0.5;
            el.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Обработка формы
    const contactForm = document.querySelector('.contact-form');
    const submitBtn = document.querySelector('.submit-btn');
    
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Простая валидация
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const message = document.getElementById('message');
            
            if (name && email && message) {
                if (name.value && email.value && message.value) {
                    // Здесь обычно отправка формы на сервер
                    alert('Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.');
                    if (contactForm) contactForm.reset();
                } else {
                    alert('Пожалуйста, заполните все поля формы.');
                }
            }
        });
    }

    // Анимация наведения на кнопки
    const buttons = document.querySelectorAll('button, .nav-link');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Обработка меню гамбургера
    const hamburger = document.querySelector('.menu-hamburger');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            // Здесь можно добавить логику для открытия/закрытия мобильного меню
            console.log('Меню гамбургер нажато');
        });
    }

    // Инициализация всех изображений
    function initializeImages() {
        const allImages = document.querySelectorAll('img');
        allImages.forEach(img => {
            // Гарантируем, что изображения видны
            img.style.opacity = '1';
            img.style.visibility = 'visible';
            
            // Добавляем обработчик ошибок
            if (!img.complete) {
                img.addEventListener('load', function() {
                    this.style.opacity = '1';
                });
            }
        });
    }

    // Запускаем инициализацию после полной загрузки страницы
    window.addEventListener('load', function() {
        initializeImages();
        document.body.classList.add('loaded');
        console.log('Все изображения загружены');
    });

    // Также запускаем при DOMContentLoaded на случай быстрой загрузки
    initializeImages();
});

// Добавляем CSS для гарантии видимости изображений
const style = document.createElement('style');
style.textContent = `
    .project-card img,
    .team-member img,
    .image-frame img {
        opacity: 1 !important;
        visibility: visible !important;
        display: block !important;
    }
    
    .project-info,
    .member-info {
        opacity: 1 !important;
        visibility: visible !important;
    }
    
    .service-item,
    .team-member,
    .masonry-item {
        opacity: 1 !important;
        visibility: visible !important;
    }
    
    /* Анимации для плавного появления */
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .animate-in {
        animation: fadeIn 0.8s ease forwards;
    }
    
    /* Стили для меню гамбургера */
    .menu-hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(6px, 6px);
    }
    
    .menu-hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .menu-hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(6px, -6px);
    }
    
    .menu-hamburger span {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);