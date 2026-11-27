document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.hidden');
    hiddenElements.forEach(el => observer.observe(el));

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form submission mock
    /*const form = document.querySelector('.minimal-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            btn.textContent = 'ENVIANDO...';
            btn.style.opacity = '0.7';

            // Simulate network request
            setTimeout(() => {
                btn.textContent = '¡ENVIADO!';
                btn.style.backgroundColor = '#2ecc71';
                btn.style.color = '#fff';
                btn.style.opacity = '1';
                form.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                }, 3000);
            }, 1000);
        });
    }*/
});

// ── TYPEWRITER EFFECT ──
const words = [
    "tu marca en Instagram.",
    "tu marca en TikTok.",
    "tu marca en Facebook.",
    "tu negocio digital."
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typewriterEl = document.getElementById("typewriter");

function type() {
    if (!typewriterEl) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
        typewriterEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        speed = 2000; // Pausa antes de borrar
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
    }

    setTimeout(type, speed);

}

type();

function formActions() {
    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const submitBtn = document.getElementById("submitBtn");
        const formStatus = document.getElementById("formStatus");

        const data = {
            nombre: document.getElementById("nombre").value,
            email: document.getElementById("email").value,
            mensaje: document.getElementById("mensaje").value
        };

        submitBtn.textContent = "ENVIANDO...";
        submitBtn.disabled = true;


        const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxIRK07ppvDSs0qTrMo_RCowM4URgb8tOdHzqbzKJ9uv04tiwB2gf4RNKOBDS-p6Ig2/exec";
        console.log("ENVIANDO FORMULARIO");
        fetch(SCRIPT_URL, {
            method: "POST",
            body: JSON.stringify(data)
        })
            .then(response => response.json())
            .then(result => {
                formStatus.style.display = "block";
                formStatus.textContent = "✅ ¡Mensaje enviado correctamente!";
                contactForm.reset();
                submitBtn.textContent = "ENVIAR MENSAJE";
                submitBtn.disabled = false;
            })
            .catch(error => {
                formStatus.style.display = "block";
                formStatus.style.color = "#ff4444";
                formStatus.textContent = "❌ Hubo un error. Intenta de nuevo.";
                submitBtn.textContent = "ENVIAR MENSAJE";
                submitBtn.disabled = false;
            });
    });
};

formActions();
