// Sticky Header
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-list a');

burger.addEventListener('click', () => {
    nav.classList.toggle('active');
    const icon = burger.querySelector('i');
    if (nav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
        burger.querySelector('i').classList.remove('fa-xmark');
        burger.querySelector('i').classList.add('fa-bars');
    });
});

// Scroll Animations (Intersection Observer)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger counter animation if it's an advantage card
            if (entry.target.classList.contains('adv-card')) {
                const counter = entry.target.querySelector('.counter');
                if (counter && !counter.classList.contains('counted')) {
                    startCounter(counter);
                    counter.classList.add('counted');
                }
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-up').forEach(el => {
    observer.observe(el);
});

// Counter Animation
function startCounter(counter) {
    const target = +counter.getAttribute('data-target');
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60fps
    
    let current = 0;
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            counter.innerText = Math.ceil(current);
            requestAnimationFrame(updateCounter);
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
}

// Portfolio Filter
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    });
});

// Calculator Logic
const calcType = document.getElementById('calc-type');
const calcArea = document.getElementById('calc-area');
const areaVal = document.getElementById('area-val');
const calcFinish = document.getElementById('calc-finish');
const calcTotal = document.getElementById('calc-total');

function calculateCost() {
    const pricePerSqm = parseInt(calcType.value);
    const area = parseInt(calcArea.value);
    const finishMultyplier = parseFloat(calcFinish.value);
    
    areaVal.innerText = area;
    
    const total = pricePerSqm * area * finishMultyplier;
    
    // Format to currency
    const formattedTotal = new Intl.NumberFormat('ru-RU').format(Math.round(total)) + ' ₽';
    calcTotal.innerText = formattedTotal;
}

calcType.addEventListener('change', calculateCost);
calcArea.addEventListener('input', calculateCost);
calcFinish.addEventListener('change', calculateCost);

// Initial calculation
calculateCost();

// Form submits
document.getElementById('quick-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Спасибо за заявку! Наш менеджер скоро свяжется с вами.');
    e.target.reset();
});

document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Ваше сообщение отправлено! Мы свяжемся с вами в течение 10 минут.');
    e.target.reset();
});
