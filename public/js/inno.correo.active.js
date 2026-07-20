document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); // Previene el comportamiento nativo

            // Validación nativa previa de HTML5
            if (!contactForm.checkValidity()) {
                showStatus('Por favor, rellena todos los campos correctamente.', 'error');
                return;
            }

            // Sanitización sutil e interfaz visual en estado de carga
            submitBtn.disabled = true;
            btnText.textContent = 'Enviando...';
            formStatus.style.display = 'none';

            // Captura segura de los datos del formulario
            const formData = new FormData(contactForm);
            const data = {
                name: formData.get('name').trim(),
                email: formData.get('email').trim(),
                subject: formData.get('subject').trim(),
                message: formData.get('message').trim()
            };

            // REEMPLAZAR AQUÍ POR TU ID DE ENDPOINT SEGURO (Ejem. de FormSubmit o Formspree)
            // Tu correo electrónico nunca es visible en la web pública.

            
            const ENDPOINT_TOKEN = "xzdngwjn"; 
            const secureUrl = `https://formspree.io/f/${ENDPOINT_TOKEN}`;

            try {
                const response = await fetch(secureUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(data)
                });

                if (response.ok) {
                    showStatus('¡Mensaje enviado con éxito! Nos comunicaremos pronto.', 'success');
                    contactForm.reset(); // Limpia los campos
                } else {
                    throw new Error('Error en el servidor externo');
                }
            } catch (error) {
                console.error('Email Error:', error);
                showStatus('Hubo un inconveniente al enviar tu mensaje. Inténtalo de nuevo más tarde.', 'error');
            } finally {
                // Restaura el botón a su estado original
                submitBtn.disabled = false;
                btnText.textContent = 'Enviar Mensaje';
            }
        });
    }

    // Función auxiliar para mostrar mensajes de retroalimentación elegantes
    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.style.display = 'block';
        if (type === 'success') {
            formStatus.style.color = '#2e7d32'; // Verde corporativo éxito
        } else {
            formStatus.style.color = '#c62828'; // Rojo error
        }
    }
});