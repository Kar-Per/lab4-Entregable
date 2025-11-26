const form = document.getElementById('contactForm');

form.addEventListener('submit', function (event) {
    const name = document.getElementById('nombre').value;
    const email = document.getElementById('correo').value;
    const reason = document.getElementById('motivo').value.trim().split(/\s+/).filter(word => word.length > 0);

    if (nombre === '' || correo === '' || razon.length === 0) {
        alert('Por favor, completa todos los campos.');
        event.preventDefault();
    } else if (reason.length > 120) {
        alert('El motivo del contacto no puede tener más de 120 palabras.');
        event.preventDefault();
    } else {
        alert('¡Formulario enviado correctamente!');
    }
});