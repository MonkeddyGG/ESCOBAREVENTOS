document.addEventListener('DOMContentLoaded', () => {
    // Menú hamburguesa móvil
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        icon.classList.toggle('fa-bars');
        icon.classList.toggle('fa-times');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });

    // Resaltar enlace activo al hacer scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // Enviar cotización directamente por WhatsApp
    const quoteForm = document.getElementById('quoteForm');
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const tipoEvento = document.getElementById('tipoEvento').value;
        const fecha = document.getElementById('fecha').value;
        const invitados = document.getElementById('invitados').value;
        const lugar = document.getElementById('lugar').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();

        const serviciosSeleccionados = [];
        quoteForm.querySelectorAll('input[type="checkbox"]:checked').forEach(checkbox => {
            serviciosSeleccionados.push(checkbox.value);
        });

        const texto = `¡Hola *Escobar Eventos PV*! Quiero solicitar una cotización:\n\n` +
            `👤 *Nombre:* ${nombre}\n` +
            `🎉 *Evento:* ${tipoEvento}\n` +
            `📅 *Fecha:* ${fecha}\n` +
            `👥 *Invitados:* ${invitados}\n` +
            `📍 *Lugar:* ${lugar}\n` +
            `🎶 *Servicios:* ${serviciosSeleccionados.join(', ') || 'Por definir'}\n` +
            (mensaje ? `📝 *Detalles:* ${mensaje}\n` : '');

        const telefono = '523221713031';
        const url = `https://wa.me/${telefono}?text=${encodeURIComponent(texto)}`;
        window.open(url, '_blank');
    });
});