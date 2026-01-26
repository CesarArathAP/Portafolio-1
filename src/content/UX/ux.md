# Historias de Usuario - Portafolio Profesional

## Objetivo del Proyecto
Construir un portafolio profesional utilizando Astro, integrando un template de HTML5 UP y adaptándolo a las necesidades del desarrollador.

---

## Historias de Usuario

### 📱 HU-01: Navegación del Portafolio
**Como** visitante del portafolio  
**Quiero** ver un portafolio visualmente atractivo y bien estructurado  
**Para** conocer las habilidades y proyectos del desarrollador de manera clara y profesional

**Criterios de Aceptación:**
- ✅ El portafolio tiene un diseño moderno y responsive
- ✅ La navegación es intuitiva con menú claro (Inicio, Áreas de Especialización, Logros, Perfil Completo, Contacto)
- ✅ El sitio se ve correctamente en dispositivos móviles, tablets y desktop
- ✅ Las imágenes se cargan optimizadas (WebP, lazy loading)
- ✅ El tema claro/oscuro funciona correctamente

**Estado:** ✅ Completado

---

### 📧 HU-02: Formulario de Contacto
**Como** visitante del portafolio  
**Quiero** enviar un mensaje a través del formulario de contacto  
**Para** poder comunicarme con el desarrollador de manera directa

**Criterios de Aceptación:**
- ✅ El formulario tiene campos para: nombre, email, teléfono (opcional), asunto y mensaje
- ✅ Los campos obligatorios están claramente marcados con asterisco (*)
- ✅ El formulario valida que el email tenga formato correcto
- ✅ El formulario tiene estilos modernos con transiciones suaves
- ✅ Hay efectos visuales al hacer hover y focus en los campos
- 🔄 El formulario envía la información al correo electrónico del desarrollador
- 🔄 Se muestra un mensaje de confirmación al enviar exitosamente
- 🔄 Se muestra un mensaje de error si falla el envío

**Estado:** 🔄 En Progreso (falta integración con backend)

---

### 🎨 HU-03: Visualización de Proyectos
**Como** visitante del portafolio  
**Quiero** ver los proyectos destacados del desarrollador  
**Para** evaluar su experiencia y habilidades técnicas

**Criterios de Aceptación:**
- ✅ Los proyectos se muestran en cards con imagen, título, descripción y tecnologías
- ✅ Cada proyecto tiene enlaces a GitHub/demo si están disponibles
- ✅ Los proyectos están organizados por categorías o etiquetas
- ✅ Hay una página dedicada para ver todos los proyectos (Logros)
- ✅ Las imágenes de los proyectos tienen efecto hover

**Estado:** ✅ Completado

---

### 👤 HU-04: Información Personal y Profesional
**Como** visitante del portafolio  
**Quiero** conocer la información profesional del desarrollador  
**Para** entender su experiencia, educación y habilidades

**Criterios de Aceptación:**
- ✅ Hay una sección "Sobre mi" con información personal
- ✅ Se muestra la educación y experiencia profesional
- ✅ Las habilidades técnicas están listadas de manera clara
- ✅ Hay enlaces a redes sociales (GitHub, LinkedIn)
- ✅ La información de contacto es fácilmente accesible

**Estado:** ✅ Completado

---

### 🔍 HU-05: Búsqueda de Contenido
**Como** visitante del portafolio  
**Quiero** buscar contenido específico en el portafolio  
**Para** encontrar rápidamente información relevante

**Criterios de Aceptación:**
- ✅ Hay un buscador accesible desde el menú principal
- ✅ El buscador permite buscar en proyectos, publicaciones y páginas
- ✅ Los resultados se muestran de manera clara y organizada
- ✅ El buscador es responsive y funciona en móviles

**Estado:** ✅ Completado

---

### 🌐 HU-06: Internacionalización
**Como** visitante del portafolio  
**Quiero** poder cambiar el idioma del sitio  
**Para** ver el contenido en mi idioma preferido

**Criterios de Aceptación:**
- ✅ Hay un selector de idioma en el header
- ✅ El sitio soporta español e inglés
- ✅ El idioma seleccionado se guarda en localStorage
- ✅ Todo el contenido se traduce correctamente
- ✅ Las URLs se mantienen consistentes al cambiar idioma

**Estado:** ✅ Completado

---

### 📱 HU-07: Responsive Design
**Como** visitante móvil del portafolio  
**Quiero** que el sitio se vea bien en mi dispositivo móvil  
**Para** poder navegar cómodamente desde cualquier dispositivo

**Criterios de Aceptación:**
- ✅ El menú se convierte en hamburguesa en móviles
- ✅ Las imágenes se adaptan al tamaño de pantalla
- ✅ El texto es legible sin hacer zoom
- ✅ Los botones y enlaces son fáciles de tocar
- ✅ El formulario de contacto funciona bien en móviles

**Estado:** ✅ Completado

---

### 🚀 HU-08: Rendimiento y SEO
**Como** visitante del portafolio  
**Quiero** que el sitio cargue rápidamente  
**Para** tener una buena experiencia de navegación

**Criterios de Aceptación:**
- ✅ Las imágenes están optimizadas (WebP, tamaños apropiados)
- ✅ El sitio tiene meta tags para SEO
- ✅ Hay Open Graph tags para compartir en redes sociales
- ✅ El sitio tiene un favicon
- ✅ El tiempo de carga inicial es menor a 3 segundos

**Estado:** ✅ Completado

---

### 📊 HU-09: Publicaciones y Blog
**Como** visitante del portafolio  
**Quiero** leer las publicaciones o artículos del desarrollador  
**Para** conocer sus conocimientos y experiencias compartidas

**Criterios de Aceptación:**
- ✅ Hay una sección de publicaciones/noticias
- ✅ Las publicaciones se muestran con título, resumen y fecha
- ✅ Se pueden filtrar publicaciones por categoría o etiqueta
- ✅ Hay un feed RSS disponible
- ✅ Las publicaciones tienen diseño atractivo y legible

**Estado:** ✅ Completado

---

### 🎯 HU-10: Despliegue y Accesibilidad Pública
**Como** desarrollador del portafolio  
**Quiero** que mi portafolio esté publicado en GitHub Pages  
**Para** que sea accesible públicamente desde una URL

**Criterios de Aceptación:**
- 🔄 El proyecto está configurado para desplegar en GitHub Pages
- 🔄 Hay un workflow de GitHub Actions para despliegue automático
- 🔄 El sitio es accesible desde una URL pública
- 🔄 Los cambios en la rama main se despliegan automáticamente
- 🔄 El dominio personalizado está configurado (opcional)

**Estado:** 🔄 Pendiente

---

## Leyenda de Estados

- ✅ **Completado**: La historia de usuario está implementada y funcional
- 🔄 **En Progreso**: Se está trabajando en la implementación
- ⏳ **Pendiente**: Aún no se ha iniciado el desarrollo
- ❌ **Bloqueado**: Hay impedimentos para continuar

---

## Próximos Pasos

1. **Integrar backend para formulario de contacto** (HU-02)
   - Configurar servicio de email (EmailJS, Formspree, o API propia)
   - Implementar validación del lado del servidor
   - Agregar mensajes de confirmación/error

2. **Configurar despliegue en GitHub Pages** (HU-10)
   - Crear workflow de GitHub Actions
   - Configurar build para producción
   - Probar despliegue y acceso público

3. **Optimizaciones finales**
   - Auditoría de rendimiento con Lighthouse
   - Pruebas de accesibilidad
   - Revisión de SEO

---

## Notas Técnicas

- **Framework**: Astro 5.16.11
- **Estilos**: TailwindCSS + CSS personalizado
- **Componentes interactivos**: Preact
- **Imágenes**: Optimización automática con Astro Image
- **Control de versiones**: Git
- **Hosting**: GitHub Pages (próximamente)