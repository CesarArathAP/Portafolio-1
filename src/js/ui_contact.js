// Contact form handling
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
    const data = {
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        subject: formData.get("subject"),
        message: formData.get("message"),
    };

    try {
        // Enviar datos al API
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        // Mostrar mensaje
        formMessage.classList.remove("hidden");

        if (result.success) {
            // Éxito
            formMessage.className =
                "mt-4 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800";
            formMessage.innerHTML = `
                <div class="flex items-start gap-3">
                    <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                    </svg>
                    <div>
                        <p class="font-semibold">¡Mensaje enviado exitosamente!</p>
                        <p class="text-sm mt-1">${result.message}</p>
                    </div>
                </div>
            `;

            // Limpiar formulario
            form.reset();
        } else {
            // Error
            formMessage.className =
                "mt-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800";
            formMessage.innerHTML = `
                <div class="flex items-start gap-3">
                    <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                    </svg>
                    <div>
                        <p class="font-semibold">Error al enviar el mensaje</p>
                        <p class="text-sm mt-1">${result.message}</p>
                    </div>
                </div>
            `;
        }
    } catch (error) {
        // Error de red
        formMessage.classList.remove("hidden");
        formMessage.className =
            "mt-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800";
        formMessage.innerHTML = `
            <div class="flex items-start gap-3">
                <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
                </svg>
                <div>
                    <p class="font-semibold">Error de conexión</p>
                    <p class="text-sm mt-1">No se pudo conectar con el servidor. Por favor, verifica tu conexión e intenta nuevamente.</p>
                </div>
            </div>
        `;
    } finally {
        // Rehabilitar botón
        submitBtn.disabled = false;
        btnText.classList.remove("hidden");
        btnLoading.classList.add("hidden");
    }
});
