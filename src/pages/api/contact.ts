import type { APIRoute } from 'astro';
import { MailerSend, EmailParams, Sender, Recipient } from 'mailersend';
import { getContactEmailTemplate, getContactEmailText } from '../../utils/emailTemplate.js';
import { SITE } from '../../config';

// Enable server-side rendering for this endpoint
export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
    try {
        // Obtener datos del formulario
        const data = await request.json();
        const { name, email, phone, subject, message } = data;

        // Validar datos requeridos
        if (!name || !email || !subject || !message) {
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'Todos los campos obligatorios deben ser completados',
                }),
                {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' },
                }
            );
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'El formato del email no es válido',
                }),
                {
                    status: 400,
                    headers: { 'Content-Type': 'application/json' },
                }
            );
        }

        // Configurar MailerSend
        const mailerSend = new MailerSend({
            apiKey: import.meta.env.MAILERSEND_API_KEY || '',
        });

        // Verificar que la API key existe
        if (!import.meta.env.MAILERSEND_API_KEY) {
            console.error('MAILERSEND_API_KEY no está configurada');
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'Error de configuración del servidor',
                }),
                {
                    status: 500,
                    headers: { 'Content-Type': 'application/json' },
                }
            );
        }

        // Configurar el email
        const sentFrom = new Sender(
            import.meta.env.MAILERSEND_FROM_EMAIL || 'noreply@yourdomain.com',
            import.meta.env.MAILERSEND_FROM_NAME || 'Portafolio Contact Form'
        );
        const recipients = [new Recipient(SITE.email, SITE.author)];

        // Generar templates de email
        const htmlContent = getContactEmailTemplate(data);
        const textContent = getContactEmailText(data);

        const emailParams = new EmailParams()
            .setFrom(sentFrom)
            .setTo(recipients)
            .setReplyTo({ email: email, name: name })
            .setSubject(`[Portafolio] ${subject}`)
            .setHtml(htmlContent)
            .setText(textContent);

        // Enviar el email
        await mailerSend.email.send(emailParams);

        // Respuesta exitosa
        return new Response(
            JSON.stringify({
                success: true,
                message: '¡Mensaje enviado exitosamente! Te responderemos pronto.',
            }),
            {
                status: 200,
                headers: { 'Content-Type': 'application/json' },
            }
        );
    } catch (error) {
        console.error('Error al enviar email:', error);

        return new Response(
            JSON.stringify({
                success: false,
                message: 'Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.',
            }),
            {
                status: 500,
                headers: { 'Content-Type': 'application/json' },
            }
        );
    }
};
