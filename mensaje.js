// ── Sanitización ─────────────────────────────────────────────
/**
 * Elimina caracteres HTML peligrosos para prevenir XSS.
 * Los valores nunca se insertan en el DOM directamente,
 * pero se sanitizan antes de enviarlos a EmailJS como precaución.
 */
function sanitize(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#x27;')
        .replace(/\//g, '&#x2F;');
}

/**
 * Valida formato de email básico.
 */
function esEmailValido(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Formulario ────────────────────────────────────────────────
const btn = document.getElementById('button');

document.getElementById('form').addEventListener('submit', function (event) {
    event.preventDefault();

    // Obtener valores
    const name    = document.getElementById('user_name').value.trim();
    const phone   = document.getElementById('user_phone').value.trim();
    const email   = document.getElementById('user_email').value.trim();
    const subject = document.getElementById('user_subject').value.trim();
    const message = document.getElementById('user_message').value.trim();

    // Validar campos vacíos
    if (!name || !phone || !email || !subject || !message) {
        alert('Por favor, completá todos los campos antes de enviar.');
        return;
    }

    // Validar formato de email
    if (!esEmailValido(email)) {
        alert('El correo electrónico no tiene un formato válido.');
        return;
    }

    // Validar longitudes máximas
    if (name.length > 100 || subject.length > 200 || message.length > 2000) {
        alert('Uno o más campos superan la longitud máxima permitida.');
        return;
    }

    // Sanitizar antes de enviar
    const datosLimpios = {
        user_name:    sanitize(name),
        user_phone:   sanitize(phone),
        user_email:   sanitize(email),
        user_subject: sanitize(subject),
        user_message: sanitize(message),
    };

    // Enviar con EmailJS
    btn.textContent = 'Enviando...';
    btn.disabled = true;

    const serviceID  = 'default_service';
    const templateID = 'template_aj1ab91';

    emailjs.send(serviceID, templateID, datosLimpios)
        .then(() => {
            btn.textContent = '¡Mensaje enviado!';
            alert('¡Mensaje enviado con éxito!');
            document.getElementById('form').reset();
        })
        .catch((err) => {
            console.error('EmailJS error:', err);
            btn.textContent = 'Enviar mensaje';
            alert('Error al enviar el mensaje. Intentá de nuevo más tarde.');
        })
        .finally(() => {
            btn.disabled = false;
            // Restaurar texto del botón tras 3 segundos
            setTimeout(() => { btn.textContent = 'Enviar mensaje'; }, 3000);
        });
});
