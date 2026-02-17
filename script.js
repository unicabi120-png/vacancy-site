// Calculator functionality
function updateSalary() {
    const hours = parseInt(document.getElementById('hoursInput').value) || 0;
    const days = parseInt(document.getElementById('daysInput').value) || 0;
    const hourlyRate = 5000; // Ставка за час в рублях
    const result = hours * days * hourlyRate;
    
    const resultElement = document.getElementById('resultAmount');
    resultElement.textContent = result.toLocaleString('ru-RU') + ' ₽';
    
    // Небольшая анимация при изменении
    resultElement.style.transform = 'scale(1.05)';
    setTimeout(() => {
        resultElement.style.transform = 'scale(1)';
    }, 200);
}

// Event listeners for calculator inputs
document.getElementById('hoursInput').addEventListener('input', updateSalary);
document.getElementById('daysInput').addEventListener('input', updateSalary);

// Toggle items (for cities and FAQ)
function toggleItem(element) {
    // Закрываем все остальные элементы того же типа
    const parent = element.parentElement;
    const siblings = parent.querySelectorAll('.city-item, .faq-item');
    
    siblings.forEach(sibling => {
        if (sibling !== element && sibling.classList.contains('active')) {
            sibling.classList.remove('active');
        }
    });
    
    // Переключаем текущий элемент
    element.classList.toggle('active');
}

// Scroll to CTA section
function scrollToCTA() {
    document.querySelector('.cta-section').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Form submission (без отправки на email - просто показываем сообщение)
function submitForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const telegramInput = form.querySelector('input[name="telegram"]');
    const telegram = telegramInput.value;
    
    // Простая валидация Telegram username
    if (!telegram.startsWith('@')) {
        alert('Telegram должен начинаться с @');
        return;
    }
    
    // Показываем сообщение об успехе
    const successMsg = document.getElementById('successMsg');
    successMsg.classList.add('show');
    
    // Очищаем форму
    form.reset();
    
    // Скрываем сообщение через 5 секунд
    setTimeout(() => {
        successMsg.classList.remove('show');
    }, 5000);
    
    // Здесь можно добавить отправку данных на сервер или в Telegram Bot API
    console.log('Telegram отправлен:', telegram);
}

// Animate chart on page load
window.addEventListener('load', () => {
    const path = document.getElementById('chartPath');
    if (path) {
        const length = path.getTotalLength();
        
        // Начальное состояние - линия невидима
        path.style.strokeDasharray = length;
        path.style.strokeDashoffset = length;
        
        // Анимация появления линии
        setTimeout(() => {
            path.style.transition = 'stroke-dashoffset 2s ease-out';
            path.style.strokeDashoffset = '0';
        }, 300);
    }
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Применяем анимацию к секциям при скролле
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.cities-section, .faq-section, .chart-section, .reviews-section, .cta-section');
    
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(section);
    });
});