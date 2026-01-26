import type { APIRoute } from 'astro';
import { MailerSend, EmailParams, Sender, Recipient } from 'mailersend';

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
        const recipients = [new Recipient('cesararath1976@gmail.com', 'Cesar Angeles')];

        const emailParams = new EmailParams()
            .setFrom(sentFrom)
            .setTo(recipients)
            .setReplyTo({ email: email, name: name })
            .setSubject(`[Portafolio] ${subject}`)
            .setHtml(`
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background-color: #2563eb; color: white; padding: 20px; border-radius: 8px 8px 0 0;">
            <h2 style="margin: 0;">Nuevo mensaje desde tu portafolio</h2>
          </div>
          <div style="background-color: white; padding: 30px; border-radius: 0 0 8px 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
            <h3 style="color: #2563eb; margin-top: 0;">Información del Contacto</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold; width: 120px;">Nombre:</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Email:</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;"><a href="mailto:${email}" style="color: #2563eb;">${email}</a></td>
              </tr>
              ${phone ? `
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Teléfono:</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${phone}</td>
              </tr>
              ` : ''}
              <tr>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Asunto:</td>
                <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${subject}</td>
              </tr>
            </table>
            
            <h3 style="color: #2563eb; margin-top: 30px;">Mensaje</h3>
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 6px; border-left: 4px solid #2563eb;">
              <p style="margin: 0; white-space: pre-wrap; line-height: 1.6;">${message}</p>
            </div>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 14px;">
              <p>Este mensaje fue enviado desde el formulario de contacto de tu portafolio</p>
            </div>
          </div>
        </div>
      `)
            .setText(`
        Nuevo mensaje desde tu portafolio
        
        Información del Contacto:
        - Nombre: ${name}
        - Email: ${email}
        ${phone ? `- Teléfono: ${phone}` : ''}
        - Asunto: ${subject}
        
        Mensaje:
        ${message}
        
        ---
        Este mensaje fue enviado desde el formulario de contacto de tu portafolio
      `);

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
