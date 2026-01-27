/**
 * UI Message Templates for Contact Form
 * Generates HTML for success, error, and network error messages
 */

/**
 * Success message template
 * @returns {string} HTML for success message
 */
export function getSuccessMessage() {
    return `
        <div class="flex items-start gap-3">
            <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
            </svg>
            <div>
                <p class="font-semibold">¡Mensaje enviado exitosamente!</p>
                <p class="text-sm mt-1">Te responderemos pronto.</p>
            </div>
        </div>
    `;
}

/**
 * Error message template
 * @param {string} errorMessage - The error message to display
 * @returns {string} HTML for error message
 */
export function getErrorMessage(errorMessage = 'Por favor, intenta nuevamente.') {
    return `
        <div class="flex items-start gap-3">
            <svg class="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/>
            </svg>
            <div>
                <p class="font-semibold">Error al enviar el mensaje</p>
                <p class="text-sm mt-1">${errorMessage}</p>
            </div>
        </div>
    `;
}

/**
 * Network error message template
 * @returns {string} HTML for network error message
 */
export function getNetworkErrorMessage() {
    return `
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
}

/**
 * CSS classes for message containers
 */
export const MESSAGE_CLASSES = {
    success: 'mt-4 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800',
    error: 'mt-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-800',
};
