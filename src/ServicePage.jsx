import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, MessageCircle } from 'lucide-react';
import siteConfig, { createWhatsAppLink } from './config.js';

const pages = {
  automatizacion: {
    title: 'Automatización de procesos empresariales',
    short: 'Automatización inteligente',
    description: 'Automatiza tareas repetitivas, conecta tus plataformas y mejora la trazabilidad de tus procesos con soluciones diseñadas para tu operación.',
    meta: 'Servicios de automatización de procesos empresariales con Make, Zapier e integraciones a medida. Reduce tareas manuales y conecta tus herramientas con Desweb.',
    intro: 'Menos tareas manuales. Más tiempo para hacer crecer tu negocio.',
    paragraphs: ['Analizamos cómo trabaja tu equipo para identificar tareas repetitivas, cuellos de botella y oportunidades de integración.', 'Diseñamos flujos que conectan formularios, CRM, hojas de cálculo, correo y otras plataformas, con validaciones y alertas para que la información circule de forma ordenada.'],
    bullets: ['Automatización de tareas administrativas y comerciales', 'Integración entre aplicaciones y plataformas', 'Flujos con Make y Zapier', 'Notificaciones, alertas y seguimiento de procesos', 'Documentación y acompañamiento de la solución'],
    keywords: 'automatización de procesos, automatización empresarial, Make, Zapier, integración de aplicaciones'
  },
  'desarrollo-web': {
    title: 'Diseño y desarrollo web',
    short: 'Desarrollo web',
    description: 'Creamos sitios web modernos, rápidos y administrables, enfocados en comunicar tu propuesta de valor y convertir visitas en oportunidades.',
    meta: 'Diseño y desarrollo de páginas web profesionales en WordPress. Sitios rápidos, adaptables, administrables y preparados para SEO con Desweb.',
    intro: 'Tu sitio web debe trabajar por tu negocio, no ser solo una tarjeta de presentación.',
    paragraphs: ['Diseñamos experiencias web que presentan con claridad tus servicios, fortalecen la confianza y facilitan el contacto con clientes potenciales.', 'Trabajamos la estructura, la experiencia móvil, el rendimiento y los fundamentos de posicionamiento orgánico para que tu sitio tenga una base sólida.'],
    bullets: ['Diseño web corporativo y páginas de servicios', 'Desarrollo y personalización en WordPress', 'Diseño adaptable a móviles y tabletas', 'Optimización técnica y fundamentos SEO', 'Formularios y canales de contacto'],
    keywords: 'diseño web, desarrollo web, páginas web en Colombia, WordPress, SEO técnico'
  },
  'software-a-medida': {
    title: 'Desarrollo de software a medida',
    short: 'Software a medida',
    description: 'Construimos aplicaciones y plataformas alineadas con tus procesos, reglas de negocio, usuarios e infraestructura.',
    meta: 'Desarrollo de software a medida para empresas. Aplicaciones web, plataformas e integraciones con React, Python y PHP. Diseñamos soluciones con Desweb.',
    intro: 'Cuando las herramientas disponibles no encajan, diseñamos la solución alrededor de tu operación.',
    paragraphs: ['Partimos de tus objetivos y reglas de negocio para definir una solución funcional, segura y preparada para evolucionar.', 'Podemos desarrollar módulos administrativos, portales, paneles de control, APIs e integraciones con sistemas existentes. Priorizamos entregas por etapas y validación continua.'],
    bullets: ['Aplicaciones web y plataformas empresariales', 'Paneles administrativos y dashboards', 'APIs e integración con sistemas existentes', 'Desarrollo con React, Python y PHP', 'Diseño de arquitectura y evolución por etapas'],
    keywords: 'desarrollo de software a medida, software empresarial, aplicaciones web, React, Python, PHP'
  },
  'aplicaciones-empresariales': {
    title: 'Aplicaciones empresariales y low-code',
    short: 'Aplicaciones de negocio',
    description: 'Digitaliza formularios, inspecciones, inventarios y flujos operativos con aplicaciones prácticas adaptadas a tu equipo.',
    meta: 'Desarrollo de aplicaciones empresariales y soluciones low-code con Glide. Digitaliza procesos, formularios, operaciones y equipos con Desweb.',
    intro: 'Lleva tus procesos del papel y las hojas dispersas a herramientas que tu equipo pueda usar.',
    paragraphs: ['Creamos aplicaciones internas para organizar información, facilitar el trabajo en campo y dar visibilidad a la operación.', 'Evaluamos si una plataforma low-code/no-code como Glide resuelve el caso de forma eficiente o si conviene una construcción personalizada.'],
    bullets: ['Aplicaciones internas para equipos y operaciones', 'Formularios, inspecciones y captura de datos', 'Control de inventarios y solicitudes', 'Dashboards y seguimiento de actividades', 'Prototipos y soluciones low-code con Glide'],
    keywords: 'aplicaciones empresariales, aplicaciones low-code, Glide, digitalización de procesos'
  },
  cctv: {
    title: 'Instalación, mantenimiento y diagnóstico CCTV',
    short: 'Sistemas de videovigilancia',
    description: 'Instalamos, mantenemos y diagnosticamos sistemas de videovigilancia para hogares, comercios y empresas.',
    meta: 'Servicio técnico CCTV: instalación de cámaras de seguridad, mantenimiento preventivo y correctivo y diagnóstico de sistemas de videovigilancia con Desweb.',
    intro: 'Un sistema de videovigilancia debe ofrecer imágenes confiables y estar listo cuando lo necesitas.',
    paragraphs: ['Prestamos servicios de instalación, mantenimiento y diagnóstico de sistemas CCTV, revisando los componentes que intervienen en la captura, transmisión, grabación y visualización de video.', 'Evaluamos cada instalación para identificar necesidades, fallas y alternativas de mejora. El alcance y los materiales se definen según las condiciones reales del sitio.'],
    bullets: ['Instalación y configuración de cámaras de seguridad', 'Mantenimiento preventivo y correctivo', 'Diagnóstico de cámaras sin imagen o con fallas', 'Revisión de cableado, alimentación y conectividad', 'Verificación de grabadores, almacenamiento y visualización'],
    keywords: 'instalación de cámaras de seguridad, mantenimiento CCTV, diagnóstico CCTV, cámaras IP, videovigilancia'
  }
};

export default function ServicePage({ slug }) {
  const page = pages[slug];
  useEffect(() => {
    if (!page) return;
    document.title = page.title + ' | Desweb';
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }
    description.content = page.meta;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = siteConfig.siteUrl + '/servicios/' + slug;
  }, [page, slug]);

  if (!page) return <main className="service-page"><div className="container"><h1>Página no encontrada</h1><a href="/">Volver al inicio</a></div></main>;

  const whatsapp = createWhatsAppLink('Página del servicio: ' + page.short, 'Contratar o recibir asesoría sobre ' + page.short);
  return <main className="service-page">
    <div className="container service-page-container">
      <a className="service-back" href="/"><ArrowLeft size={16} aria-hidden="true" /> Volver a Desweb</a>
      <header className="service-hero">
        <p className="service-kicker"><span className="eyebrow-dot" /> DESWEB · SOLUCIONES PARA EMPRESAS</p>
        <h1>{page.title}</h1>
        <p className="service-lead">{page.intro}</p>
        <div className="service-hero-meta"><span>ESTRATEGIA</span><i /><span>DISEÑO</span><i /><span>IMPLEMENTACIÓN</span></div>
      </header>
      <div className="service-page-columns">
        <section>
          <h2 id="service-solution-title">Soluciones pensadas para tu operación</h2>
          {page.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <h2>¿Cómo podemos ayudarte?</h2>
          <ul>{page.bullets.map((item) => <li key={item}><CheckCircle2 size={17} />{item}</li>)}</ul>
        </section>
        <aside className="service-contact-card" aria-label="Contacto para este servicio">
          <span>HABLEMOS DE TU PROYECTO</span>
          <h2>{page.short}</h2>
          <p>{page.description}</p>
          <a className="button button-lime" href={whatsapp} target="_blank" rel="noopener noreferrer">Solicitar asesoría <ArrowUpRight size={17} /></a>
          <a className="service-email" href={'mailto:' + siteConfig.email}>O escríbenos a {siteConfig.email}</a>
        </aside>
      </div>
      <section className="service-process" aria-labelledby="service-process-title">
        <h2 id="service-process-title">Un proceso claro, de principio a fin</h2>
        <div><article><b>01</b><h3>Diagnóstico</h3><p>Entendemos tu necesidad, el contexto y el resultado que esperas.</p></article><article><b>02</b><h3>Propuesta</h3><p>Definimos alcance, alternativas, prioridades y próximos pasos.</p></article><article><b>03</b><h3>Implementación</h3><p>Ejecutamos y validamos contigo la solución acordada.</p></article></div>
      </section>
      <nav className="service-other-links" aria-label="Otros servicios"><h2>Conoce también nuestros otros servicios</h2>{Object.entries(pages).filter(([key]) => key !== slug).map(([key, item]) => <a key={key} href={'/servicios/' + key}>{item.short} <ArrowUpRight size={14} /></a>)}</nav>
      <a className="service-bottom-cta" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} /> Cuéntanos qué necesitas</a>
    </div>
  </main>;
}
