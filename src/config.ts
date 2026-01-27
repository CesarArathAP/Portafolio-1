// Configuración del sitio web
import heroImage from './assets/hero-real.jpg';

export const SITE = {
  website: 'https://cesarangeles.dev/', // Tu sitio web
  author: 'Cesar Arath Angeles Perez',
  description: 'Portafolio profesional de Cesar Arath Angeles Perez - Ingeniero en Gestión y Desarrollo de Software.',
  title: 'Portafolio - Cesar Angeles',
  ogImage: 'portfolio-og.jpg',
  lightAndDarkMode: true,
  postPerPage: 3,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes

  // Información Personal
  labName: 'Portafolio',
  university: 'Ingeniero en Gestión y Desarrollo de Software',
  logo: '/Portafolio-1/assets/logo-real.svg',
  avatar: '/Portafolio-1/assets/logo-real.svg',
  email: 'cesararath1976@gmail.com',
  phone: '+52 7751505705',
  location: 'Tulancingo, Hidalgo',
  horario: 'Lunes a Viernes de 9:00 a 17:00',

  // Hero Section (Página Principal)
  hero: {
    title: 'Cesar Arath Angeles Perez',
    subtitle: 'Portafolio',
    action: 'Ver Proyectos', // Texto del botón de acción
    image: heroImage, // Imagen hero
  },

  // Navigation de Menu
  nav: [
    { text: 'Inicio', link: '/Portafolio-1', key: 'home' },
    { text: 'Habilidades Técnicas', link: '/Portafolio-1/research', key: 'research' },
    { text: 'Logros', link: '/Portafolio-1/achievements', key: 'achievements' },
    { text: 'Perfil Completo', link: '/Portafolio-1/profile', key: 'profile' },
    { text: 'Ponte en Contacto', link: '/Portafolio-1/contact', key: 'contact' },
  ],


  // Custom Pages (Appended after 'Join Us')
  customPages: [
    // Example: { text: 'Alumni', link: '/alumni', key: 'alumni' }
  ],

  // i18n Config
  i18n: {
    enabled: true,
    defaultLocale: 'es',
  }
};

export const LOCALE = {
  lang: 'es', // Código de idioma HTML
  langTag: ['es-ES'], // BCP 47 Language Tags
} as const;

export const LOGO_IMAGE = {
  enable: true,
  svg: true,
  width: 216,
  height: 46,
};

export const SOCIALS = [
  {
    link: 'https://github.com/CesarArathAP', // Tu GitHub
    active: true,
  },
  {
    link: 'https://linkedin.com/in/cesar-angeles', // Tu LinkedIn
    active: true,
  },
];

// Configuración de idioma predeterminado
export const DEFAULT_LANG: 'zh' | 'en' | 'ja' | 'ko' | 'fr' | 'de' | 'es' | 'ru' = 'es'; 
