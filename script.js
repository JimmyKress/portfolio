// ── Menú responsive ──────────────────────────────────────────
const navToggle = document.getElementById('navToggle');
const nav       = document.getElementById('nav');

navToggle.addEventListener('click', () => {
    nav.classList.toggle('abierto');
});

function cerrarMenu() {
    nav.classList.remove('abierto');
}

// Cerrar menú al hacer clic fuera de él
document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        nav.classList.remove('abierto');
    }
});

// ── Fade + slide-up al hacer scroll (tag-icon) ───────────────
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const icons = entry.target.querySelectorAll('.tag-icon');
            icons.forEach((icon, i) => {
                setTimeout(() => {
                    icon.classList.add('visible');
                }, i * 80); // 80ms entre cada icono
            });
            observer.unobserve(entry.target); // solo se ejecuta una vez
        }
    });
}, { threshold: 0.15 });

// Observar cada contenedor .tags-icon
document.querySelectorAll('.tags-icon').forEach(container => {
    observer.observe(container);
});

// ── Modal certificado ─────────────────────────────────────────
function abrirCert(src) {
    document.getElementById('cert-frame').src = src;
    document.getElementById('cert-modal').classList.add('abierto');
    document.body.style.overflow = 'hidden';
}

function cerrarCertBtn() {
    document.getElementById('cert-modal').classList.remove('abierto');
    document.getElementById('cert-frame').src = '';
    document.body.style.overflow = '';
}

// Cerrar al hacer clic en el fondo oscuro
function cerrarCert(e) {
    if (e.target === document.getElementById('cert-modal')) {
        cerrarCertBtn();
    }
}

// Cerrar con Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarCertBtn();
});
