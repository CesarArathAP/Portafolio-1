/**
 * Email template for contact form submissions
 * @param {Object} data - Contact form data
 * @param {string} data.name - Sender's name
 * @param {string} data.email - Sender's email
 * @param {string} data.phone - Sender's phone (optional)
 * @param {string} data.subject - Email subject
 * @param {string} data.message - Email message
 * @returns {string} HTML email template
 */
export function getContactEmailTemplate(data) {
    const { name, email, phone, subject, message } = data;

    return `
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
  `;
}

/**
 * Plain text version of contact email
 * @param {Object} data - Contact form data
 * @returns {string} Plain text email
 */
export function getContactEmailText(data) {
    const { name, email, phone, subject, message } = data;

    return `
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
  `.trim();
}
