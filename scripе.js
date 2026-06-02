document.addEventListener('DOMContentLoaded', function() {
    // Обновление года
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();
    
    // Система лайков для всех кнопок
    let likeButtons = document.querySelectorAll('.like-btn');
    let totalLikes = 0;
    const totalLikesElement = document.getElementById('total-likes');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            let likesSpan = this.querySelector('.likes');
            let currentLikes = parseInt(likesSpan.textContent);
            
            if (this.classList.contains('liked')) {
                currentLikes--;
                totalLikes--;
                this.classList.remove('liked');
                this.querySelector('i').classList.remove('fas');
                this.querySelector('i').classList.add('far');
            } else {
                currentLikes++;
                totalLikes++;
                this.classList.add('liked');
                this.querySelector('i').classList.remove('far');
                this.querySelector('i').classList.add('fas');
            }
            
            likesSpan.textContent = currentLikes;
            if (totalLikesElement) totalLikesElement.textContent = totalLikes;
            
            this.style.transform = 'scale(1.2)';
            setTimeout(() => { this.style.transform = 'scale(1)'; }, 200);
        });
    });
    
    // Подсчет фото в галерее
    const imageCounter = document.getElementById('image-counter');
    if (imageCounter) {
        let photos = document.querySelectorAll('.flex-card, .image-card');
        imageCounter.textContent = photos.length;
    }
    
    // Переключение вида (сетка/список)
    const gridBtn = document.getElementById('grid-view');
    const listBtn = document.getElementById('list-view');
    const galleryGrid = document.querySelector('.gallery-flex');
    
    if (gridBtn && listBtn && galleryGrid) {
        gridBtn.addEventListener('click', () => {
            galleryGrid.style.display = 'flex';
            galleryGrid.style.flexDirection = 'row';
            gridBtn.classList.add('active');
            listBtn.classList.remove('active');
        });
        
        listBtn.addEventListener('click', () => {
            galleryGrid.style.display = 'flex';
            galleryGrid.style.flexDirection = 'column';
            galleryGrid.style.alignItems = 'center';
            listBtn.classList.add('active');
            gridBtn.classList.remove('active');
        });
    }
    
    // Форма обратной связи
    const form = document.getElementById('feedbackForm');
    const formMessage = document.getElementById('formMessage');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            const subject = document.getElementById('subject')?.value;
            const message = document.getElementById('message')?.value.trim();
            const consent = document.getElementById('consent')?.checked;
            
            if (!name || !email || !subject || !message || !consent) {
                showMessage('Пожалуйста, заполните все обязательные поля', 'error');
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showMessage('Введите корректный email', 'error');
                return;
            }
            showMessage('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами.', 'success');
            form.reset();
        });
    }
    
    function showMessage(msg, type) {
        if (formMessage) {
            formMessage.innerHTML = `<div class="${type}-message"><i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${msg}</div>`;
            setTimeout(() => { formMessage.innerHTML = ''; }, 4000);
        }
    }
    
    // Аккордеон для FAQ
    const faqItems = document.querySelectorAll('.faq-question');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            const faqItem = item.closest('.faq-item');
            if (faqItem) faqItem.classList.toggle('open');
        });
    });
    
    console.log('✅ Flexbox сайт полностью загружен!');
});

// Функция для страницы галереи (совместимость)
function countPhotos() {
    let photos = document.querySelectorAll('.flex-card, .image-card');
    let counter = document.getElementById('image-counter');
    if (counter) counter.textContent = photos.length;
}

function setupLikes() {
    // Дублируем лайки для совместимости
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('Галерея загружена!');
    
    countPhotos();
    setupLikes();
    
    setTimeout(function() {
        console.log('✅ JavaScript работает правильно!');
    }, 1000);
});

document.getElementById('current-year').textContent = new Date().getFullYear();
        
const faqItems = document.querySelectorAll('.faq-question');
faqItems.forEach(item => {
    item.addEventListener('click', () => {
        const faqItem = item.closest('.faq-item');
        faqItem.classList.toggle('open');
    });
});

const form = document.getElementById('feedbackForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value.trim();
    const consent = document.getElementById('consent').checked;
    
    if (!name || !email || !subject || !message || !consent) {
        showMessage('Пожалуйста, заполните все обязательные поля', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showMessage('Пожалуйста, введите корректный email адрес', 'error');
        return;
    }
    
    showMessage('Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.', 'success');
    form.reset();
});

function showMessage(msg, type) {
    formMessage.innerHTML = `<div class="${type}-message"><i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${msg}</div>`;
    
    setTimeout(() => {
        formMessage.innerHTML = '';
    }, 5000);
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.info-card, .contact-form, .info-block').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});