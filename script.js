document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. Валидация формы ---
    const form = document.getElementById("contactForm");
    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            const email = document.getElementById("email").value;
            if (email.indexOf("@") === -1) {
                alert("Ошибка: Email должен содержать символ @");
                return;
            }
            alert("Спасибо! Ваша заявка отправлена. Мы свяжемся с вами!");
            form.reset();
        });
    }

    // --- 2. Плавное появление секций ---
    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(50px)';
        section.style.transition = 'opacity 0.8s ease-out, transform 0.8s ease-out';
        observer.observe(section);
    });

    // --- 3. БАБОЧКИ ---
    const container = document.getElementById('butterflies-container');
    const butterflyCount = 15; 

    for (let i = 0; i < butterflyCount; i++) {
        const butterfly = document.createElement('div');
        butterfly.classList.add('butterfly');
        butterfly.innerText = '🦋';
        
        const size = Math.random() * 2 + 1.5;
        butterfly.style.fontSize = ${size}rem;
        butterfly.style.left = ${Math.random() * 100}vw;
        butterfly.style.top = ${Math.random() * 100}vh;
        
        const duration = Math.random() * 10 + 10;
        butterfly.style.animationDuration = ${duration}s, 0.6s; 
        butterfly.style.animationDelay = ${Math.random() * 5}s, 0s;
        
        butterfly.style.setProperty('--x1', ${Math.random() * 200 - 100}px);
        butterfly.style.setProperty('--y1', ${Math.random() * 200 - 100}px);
        
        container.appendChild(butterfly);
        butterfly.style.animationName = 'fly-random, flap-wings';
    }

    const styleSheet = document.createElement("style");
    styleSheet.innerText = 
        @keyframes fly-random {
            0% { transform: translate(0, 0) rotate(0deg); }
            25% { transform: translate(var(--x1), var(--y1)) rotate(15deg); }
            50% { transform: translate(calc(var(--x1) * -1), calc(var(--y1) * -1)) rotate(-15deg); }
            75% { transform: translate(calc(var(--x1) * 0.5), calc(var(--y1) * 1.5)) rotate(10deg); }
            100% { transform: translate(0, 0) rotate(0deg); }
        }
    ;
    document.head.appendChild(styleSheet);

    // --- 4. АВТО-ПРОКРУТКА ---
    let userInteracted = false;

    function autoScroll() {
        if (!userInteracted) {
            window.scrollBy(0, 1); 
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 2) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
        requestAnimationFrame(autoScroll);
    }

    setTimeout(() => {
        requestAnimationFrame(autoScroll);
    }, 3000);

    ['wheel', 'touchstart', 'mousedown', 'keydown'].forEach(event => {
        window.addEventListener(event, () => {
            userInteracted = true;
        }, { passive: true });
    });
});