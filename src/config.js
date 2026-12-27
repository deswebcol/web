/**
 * Datos públicos del negocio. Personaliza estos valores antes de publicar.
 * Nunca guardes contraseñas, tokens privados ni claves secretas aquí.
 */
const config = {
  brandName: 'Desweb',
  email: 'contacto@desweb.cloud',
  phoneDisplay: '+57 313 437 3474',
  whatsappNumber: '573134373474',
  whatsappMessage: 'Hola, llegué a través de la página de Desweb y quiero conocer sus servicios.',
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

export const WHATSAPP_URL = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappMessage)}`;
export const EMAIL_URL = `mailto:${config.email}?subject=${encodeURIComponent('Consulta sobre los servicios de Desweb')}`;
export default config;
