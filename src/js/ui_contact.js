// Contact form handling with Formspree
import { getSuccessMessage, getErrorMessage, getNetworkErrorMessage, MESSAGE_CLASSES } from '../utils/emailTemplates.js';

const form = document.getElementById("contact-form");
const submitBtn = document.getElementById("submit-btn");
const btnText = document.getElementById("btn-text");
const btnLoading = document.getElementById("btn-loading");
const formMessage = document.getElementById("form-message");

form?.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Deshabilitar botón y mostrar loading
    submitBtn.disabled = true;
    btnText.classList.add("hidden");
    btnLoading.classList.remove("hidden");
    formMessage.classList.add("hidden");

    // Obtener datos del formulario
    const formData = new FormData(form);

    try {
        // Enviar datos a Formspree
        const response = await fetch(form.action, {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        });

        // Mostrar mensaje
        formMessage.classList.remove("hidden");

        if (response.ok) {
            // Éxito
            formMessage.className = MESSAGE_CLASSES.success;
            formMessage.innerHTML = getSuccessMessage();

            // Limpiar formulario
            form.reset();
        } else {
            // Error
            const data = await response.json();
            formMessage.className = MESSAGE_CLASSES.error;
            formMessage.innerHTML = getErrorMessage(data.error);
        }
    } catch (error) {
        // Error de red
        formMessage.classList.remove("hidden");
        formMessage.className = MESSAGE_CLASSES.error;
        formMessage.innerHTML = getNetworkErrorMessage();
    } finally {
        // Rehabilitar botón
        submitBtn.disabled = false;
        btnText.classList.remove("hidden");
        btnLoading.classList.add("hidden");
    }
});
