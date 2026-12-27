/**
 * Datos públicos del negocio. Personaliza estos valores antes de publicar.
 * Nunca guardes contraseñas, tokens privados ni claves secretas aquí.
 */
const config = {
  brandName: 'Desweb',
  email: 'contacto@desweb.cloud',
  phoneDisplay: '+57 323 242 8426',
  whatsappNumber: '573232428426',
  whatsappMessage: 'Hola, llegué desde la página principal de Desweb y quisiera recibir información sobre sus servicios.',
  countryLine: 'Colombia · Trabajamos contigo donde estés',
  siteUrl: 'https://desweb.cloud',
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
    youtube: '',
  },
  seo: {
    title: 'Desweb | Automatización, desarrollo web y software a medida en Colombia',
    description: 'En Desweb ayudamos a empresas a optimizar sus procesos con automatización, desarrollo web, software a medida y aplicaciones empresariales. Conversemos sobre tu proyecto.',
    locale: 'es_CO',
    areaServed: 'Colombia',
  },
  products: {
    cmmsStatus: 'En desarrollo',
  },
};

export const createWhatsAppLink = (source, interest = 'Información general') => {
  const message = [
    'Hola, equipo Desweb.',
    '',
    'Llegué desde: ' + source + '.',
    'Estoy interesado(a) en: ' + interest + '.',
    '',
    'Quisiera recibir más información.'
  ].join('\\n');
  return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
};
export const WHATSAPP_URL = createWhatsAppLink('Página principal de Desweb', 'Servicios y soluciones digitales');
export const EMAIL_URL = `mailto:${config.email}?subject=${encodeURIComponent('Consulta sobre los servicios de Desweb')}`;
export default config;
