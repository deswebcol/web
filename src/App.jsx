import { useState } from 'react';
import siteConfig, { WHATSAPP_URL, EMAIL_URL, createWhatsAppLink } from './config.js';
import ServicePage from './ServicePage.jsx';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check, ChevronDown,
  Code2, Layers3, Menu, MessageCircle, MonitorSmartphone, Workflow, X,
  Sparkles, Boxes, Gauge, ShieldCheck, Instagram, Facebook, Linkedin, Youtube, Mail, Phone, Camera, LockKeyhole, Cloud, Bot, Wrench
} from 'lucide-react';

const WHATSAPP = WHATSAPP_URL;
const EMAIL = EMAIL_URL;
const socialLinks = [
  { key: 'instagram', label: 'Instagram', icon: Instagram },
  { key: 'facebook', label: 'Facebook', icon: Facebook },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'youtube', label: 'YouTube', icon: Youtube },
].filter(({ key }) => siteConfig.social?.[key]);

const services = [
  {
    number: '01',
    slug: 'automatizacion',
    icon: Workflow,
    title: 'Automatización inteligente',
    text: 'Conecta tus herramientas, elimina tareas repetitivas y recupera tiempo para lo que sí mueve tu negocio.',
    tags: ['Make', 'Zapier', 'Integraciones']
  },
  {
    number: '02',
    slug: 'desarrollo-web',
    icon: MonitorSmartphone,
    title: 'Web que convierte',
    text: 'Experiencias digitales rápidas, claras y preparadas para convertir visitas en conversaciones comerciales.',
    tags: ['Diseño web', 'WordPress', 'SEO']
  },
  {
    number: '03',
    slug: 'software-a-medida',
    icon: Code2,
    title: 'Software a tu medida',
    text: 'Aplicaciones y plataformas pensadas alrededor de tus procesos, tus equipos y tus objetivos.',
    tags: ['React', 'PHP', 'Python']
  },
  {
    number: '04',
    slug: 'aplicaciones-empresariales',
    icon: Layers3,
    title: 'Aplicaciones de negocio',
    text: 'Digitaliza operaciones con soluciones prácticas, desde herramientas internas hasta productos escalables.',
    tags: ['Low-code', 'Glide', 'Dashboards']
  },
  {
    number: '05',
    slug: 'cctv',
    icon: Camera,
    title: 'CCTV: instalación y mantenimiento',
    text: 'Instalamos, mantenemos y diagnosticamos sistemas de videovigilancia para hogares, comercios y empresas.',
    tags: ['Cámaras de seguridad', 'Diagnóstico', 'Mantenimiento']
  }
];

const products = [
  {
    label: 'PRODUCTO EN DESARROLLO',
    name: 'CMMS',
    title: 'Mantenimiento bajo control.',
    description: 'Una experiencia digital para organizar activos, tareas de mantenimiento y operación en un solo lugar.',
    type: 'Gestión de mantenimiento',
    className: 'product-cmms',
    mark: 'cm',
    status: 'En construcción'
  },
  {
    label: 'SOLUCIONES A MEDIDA',
    name: 'Desweb Labs',
    title: 'De un reto real a una herramienta útil.',
    description: 'Creamos soluciones digitales que nacen de necesidades concretas y evolucionan junto a tu negocio.',
    type: 'Software personalizado',
    className: 'product-labs',
    mark: 'dw',
    status: 'Hablemos de tu idea'
  }
];

const faqs = [
  ['¿Cómo es el proceso para iniciar un proyecto?', 'Empezamos por entender el objetivo, el proceso actual y el resultado que necesitas. Después proponemos alcance, etapas y una ruta de trabajo clara.'],
  ['¿Trabajan con empresas pequeñas y medianas?', 'Sí. Diseñamos la solución de acuerdo con el tamaño, la operación y la etapa de crecimiento de cada negocio.'],
  ['¿Pueden conectar herramientas que ya utilizamos?', 'Podemos evaluar tus herramientas actuales y definir integraciones o automatizaciones según sus posibilidades técnicas y tus necesidades.'],
  ['¿Cómo solicito una cotización?', 'Cuéntanos qué quieres mejorar y qué resultado esperas. Podemos conversar por WhatsApp o por correo para definir los siguientes pasos.']
];

function Brand({ light = false }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="#inicio" aria-label={`${siteConfig.brandName}, inicio`}>
    <span className="brand-symbol"><span /><span /><span /></span>
    <span>{siteConfig.brandName.toLowerCase()}<span className="brand-dot">.</span></span>
  </a>;
}

function SectionEyebrow({ children, light = false }) {
  return <div className={`eyebrow ${light ? 'eyebrow-light' : ''}`}><span className="eyebrow-dot" />{children}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);\n  const [contactStatus, setContactStatus] = useState({ state: 'idle', message: '' });\n\n  const submitContact = async (event) => {\n    event.preventDefault();\n    const form = event.currentTarget;\n    const formData = new FormData(form);\n    const payload = Object.fromEntries(formData.entries());\n    payload.source = window.location.pathname === '/' ? 'Página principal' : window.location.pathname;\n    setContactStatus({ state: 'sending', message: 'Enviando tu solicitud...' });\n    try {\n      const response = await fetch('/api/contact', {\n        method: 'POST',\n        headers: { 'Content-Type': 'application/json' },\n        body: JSON.stringify(payload)\n      });\n      const result = await response.json();\n      if (!response.ok || !result.ok) throw new Error(result.message || 'No fue posible enviar el formulario.');\n      form.reset();\n      setContactStatus({ state: 'success', message: result.message });\n    } catch (error) {\n      setContactStatus({ state: 'error', message: error.message || 'Ocurrió un error. Inténtalo nuevamente.' });\n    }\n  };

  const closeMenu = () => setMenuOpen(false);
  const serviceMatch = window.location.pathname.match(/^\/servicios\/([^/]+)\/?$/);
  if (serviceMatch) return <ServicePage slug={serviceMatch[1]} />;

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`} aria-label="Navegación principal">
            <a href="#soluciones" onClick={closeMenu}>Soluciones</a>
            <a href="#portafolio" onClick={closeMenu}>Portafolio</a>
            <a href="#productos" onClick={closeMenu}>Productos</a>
            <a href="#nosotros" onClick={closeMenu}>Nosotros</a>
            <a href="#preguntas" onClick={closeMenu}>FAQ</a>
            <a className="nav-cta" href="#contacto" onClick={closeMenu}>Hablemos <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-grid-lines" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <SectionEyebrow light>TECNOLOGÍA CON PROPÓSITO</SectionEyebrow>
              <h1>Tu próximo nivel<br />empieza con <span>una mejor</span><br /><span className="hero-highlight">solución.</span></h1>
              <p className="hero-description">Diseñamos software, automatizaciones y experiencias digitales para que tu negocio avance con menos fricción y más posibilidades.</p>
              <div className="hero-actions">
                <a className="button button-lime" href="#contacto">Hablemos de tu proyecto <ArrowUpRight size={18} /></a>
                <a className="text-link text-link-light" href="#productos">Explorar productos <ArrowDownRight size={17} /></a>
              </div>
              <div className="hero-proof">
                <div className="proof-orbit"><span /><span /><span /></div>
                <p><strong>Ideas claras. Tecnología útil.</strong><br /><span>Soluciones pensadas para tu operación real.</span></p>
              </div>
            </div>

            <div className="hero-visual" aria-label="Ilustración abstracta de soluciones digitales">
              <div className="visual-glow" />
              <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
              <div className="visual-node node-top"><Sparkles size={17} /><span>Ideas</span></div>
              <div className="visual-node node-right"><Workflow size={17} /><span>Procesos</span></div>
              <div className="visual-node node-bottom"><Gauge size={17} /><span>Resultados</span></div>
              <div className="core-card">
                <div className="core-card-top"><span className="core-mini-logo">d.</span><span className="live-pill"><i /> ENFOCADOS EN TI</span></div>
                <div className="core-glyph"><span /><span /><span /><span /></div>
                <div className="core-card-bottom"><strong>Desweb</strong><span>Digital, con intención.</span></div>
              </div>
              <div className="floating-chip chip-one"><span className="chip-icon chip-green"><Check size={14} /></span><span><b>Menos tareas</b><small>Más enfoque</small></span></div>
              <div className="floating-chip chip-two"><span className="chip-icon chip-purple"><Boxes size={15} /></span><span><b>Todo conectado</b><small>Mejor flujo de trabajo</small></span></div>
              <div className="visual-caption">TECNOLOGÍA · ESTRATEGIA · EVOLUCIÓN</div>
            </div>
          </div>
          <div className="container hero-bottom"><span>CONSTRUIMOS LO QUE SIGUE</span><div className="scroll-line" /><a href="#soluciones">Descubre cómo <ArrowDownRight size={15} /></a></div>
        </section>

        <section className="intro-section section-pad" id="nosotros">
          <div className="container intro-layout">
            <SectionEyebrow>QUIÉNES SOMOS</SectionEyebrow>
            <div className="intro-content">
              <h2>La tecnología debe adaptarse a tu negocio. <span>No al revés.</span></h2>
              <div className="intro-bottom">
                <p>En Desweb convertimos retos cotidianos en soluciones digitales claras. Combinamos estrategia, diseño y desarrollo para simplificar procesos y ayudarte a crecer con bases más sólidas.</p>
                <a className="round-link" href="#contacto" aria-label="Conoce cómo podemos ayudarte"><ArrowUpRight size={21} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className="services-section section-pad" id="soluciones">
          <div className="container">
            <div className="section-heading">
              <div><SectionEyebrow>QUÉ HACEMOS</SectionEyebrow><h2>Soluciones para<br /><span>seguir avanzando.</span></h2></div>
              <p>Elegimos la tecnología según el problema que necesitas resolver, no al contrario.</p>
            </div>
            <div className="services-grid">
              {services.map(({ number, slug, icon: Icon, title, text, tags }) => (
                <article className="service-card" key={number}>
                  <div className="service-top"><span className="service-number">{number}</span><span className="service-icon"><Icon size={21} strokeWidth={1.7} /></span></div>
                  <h3>{title}</h3><p>{text}</p>
                  <div className="service-tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <a href={`/servicios/${slug}`} className="service-arrow" aria-label={`Conocer el servicio ${title}`}><span>Conocer servicio</span><ArrowUpRight size={17} /></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="products-section section-pad" id="productos">
          <div className="container">
            <div className="section-heading products-heading">
              <div><SectionEyebrow light>ECOSISTEMA DESWEB</SectionEyebrow><h2>Productos en desarrollo<br /><span>que estamos construyendo.</span></h2></div>
              <p>Estamos construyendo un ecosistema de plataformas propias. Conoce las iniciativas, su propósito y evolución mientras avanzan hacia su lanzamiento.</p>
            </div>
            <div className="products-grid products-grid-four">
              <article className="product-card">
                <div className="product-art product-art-gmao">
                  <div className="product-art-grid" />
                  <div className="product-product-icon"><Wrench size={42} strokeWidth={1.35} /></div>
                  <span className="product-art-label"><span>GESTIÓN OPERATIVA</span><ArrowUpRight size={16} /></span>
                </div>
                <div className="product-info">
                  <div className="product-type">Plataforma empresarial<span>GMAO</span></div>
                  <h3>GMAO Link</h3>
                  <h4>Mantenimiento y activos bajo control.</h4>
                  <p>Centraliza la gestión del mantenimiento, los activos y las operaciones para dar seguimiento al trabajo y mejorar el control operativo.</p>
                  <a href="https://gmao.deswebgroup.com/" target="_blank" rel="noopener noreferrer" className="product-link">Conocer el proyecto <ArrowUpRight size={16} /></a>
                  <a href={createWhatsAppLink("Tarjeta del producto GMAO Link", "Recibir información sobre GMAO Link")} target="_blank" rel="noopener noreferrer" className="product-contact-link">Consultar por WhatsApp <MessageCircle size={14} /></a>
                </div>
              </article>

              <article className="product-card">
                <div className="product-art product-art-gestor">
                  <div className="product-art-grid" />
                  <div className="product-product-icon"><LockKeyhole size={42} strokeWidth={1.35} /></div>
                  <span className="product-art-label"><span>SEGURIDAD DIGITAL</span><ArrowUpRight size={16} /></span>
                </div>
                <div className="product-info">
                  <div className="product-type">Gestión de credenciales<span>GESTOR</span></div>
                  <h3>Gestor de contraseñas</h3>
                  <h4>Tus credenciales, organizadas y protegidas.</h4>
                  <p>Administra credenciales digitales desde un espacio centralizado, con acceso organizado para facilitar su gestión.</p>
                  <a href="https://gestor.deswebgroup.com/" target="_blank" rel="noopener noreferrer" className="product-link">Conocer el proyecto <ArrowUpRight size={16} /></a>
                  <a href={createWhatsAppLink("Tarjeta del producto Gestor de contraseñas", "Recibir información sobre Gestor de contraseñas")} target="_blank" rel="noopener noreferrer" className="product-contact-link">Consultar por WhatsApp <MessageCircle size={14} /></a>
                </div>
              </article>

              <article className="product-card">
                <div className="product-art product-art-cloud">
                  <div className="product-art-grid" />
                  <div className="product-product-icon"><Cloud size={44} strokeWidth={1.35} /></div>
                  <span className="product-art-label"><span>RECURSOS DIGITALES</span><ArrowUpRight size={16} /></span>
                </div>
                <div className="product-info">
                  <div className="product-type">Ecosistema de recursos<span>DESCloud</span></div>
                  <h3>DesCloud</h3>
                  <h4>Un universo digital, en un solo lugar.</h4>
                  <p>Descubre, gestiona y accede a recursos digitales desde una plataforma centralizada. Integra catálogo por categorías, búsqueda, almacenamiento, planes, suscripciones y control de acceso.</p>
                  <a href="https://cloud.deswebgroup.com/" target="_blank" rel="noopener noreferrer" className="product-link">Conocer el proyecto <ArrowUpRight size={16} /></a>
                  <a href={createWhatsAppLink("Tarjeta del producto DesCloud", "Recibir información sobre DesCloud")} target="_blank" rel="noopener noreferrer" className="product-contact-link">Consultar por WhatsApp <MessageCircle size={14} /></a>
                </div>
              </article>

              <article className="product-card">
                <div className="product-art product-art-agents">
                  <div className="product-art-grid" />
                  <div className="product-product-icon"><Bot size={44} strokeWidth={1.35} /></div>
                  <span className="product-art-label"><span>INTELIGENCIA ARTIFICIAL</span><ArrowUpRight size={16} /></span>
                </div>
                <div className="product-info">
                  <div className="product-type">Automatización inteligente<span>AGENTES IA</span></div>
                  <h3>Agentes Desweb</h3>
                  <h4>Agentes inteligentes para nuevos flujos de trabajo.</h4>
                  <p>Explora soluciones basadas en agentes de inteligencia artificial para apoyar procesos, conectar herramientas y ampliar las capacidades de tu operación.</p>
                  <a href="https://agente.deswebgroup.com/" target="_blank" rel="noopener noreferrer" className="product-link">Conocer el proyecto <ArrowUpRight size={16} /></a>
                  <a href={createWhatsAppLink("Tarjeta del producto Agentes Desweb", "Recibir información sobre Agentes Desweb")} target="_blank" rel="noopener noreferrer" className="product-contact-link">Consultar por WhatsApp <MessageCircle size={14} /></a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="approach-section section-pad">
          <div className="container approach-layout">
            <div className="approach-copy"><SectionEyebrow>UNA FORMA DE TRABAJAR</SectionEyebrow><h2>Menos complejidad.<br /><span>Más claridad.</span></h2><p>No necesitas sumar herramientas por sumar. Necesitas una solución que encaje con tu equipo y te ayude a trabajar mejor.</p><a className="button button-dark" href="#contacto">Cuéntanos tu reto <ArrowUpRight size={17} /></a></div>
            <div className="approach-steps">
              <div className="approach-step"><span>01</span><div><h3>Entendemos</h3><p>Escuchamos tu objetivo, mapeamos el proceso y encontramos dónde está la oportunidad.</p></div><MessageCircle size={20} /></div>
              <div className="approach-step"><span>02</span><div><h3>Diseñamos</h3><p>Definimos una solución realista, priorizando lo que aporta valor desde el inicio.</p></div><Layers3 size={20} /></div>
              <div className="approach-step"><span>03</span><div><h3>Construimos y mejoramos</h3><p>Desarrollamos, validamos contigo y dejamos espacio para evolucionar.</p></div><Gauge size={20} /></div>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="preguntas">
          <div className="container faq-layout">
            <div><SectionEyebrow>PREGUNTAS FRECUENTES</SectionEyebrow><h2>Antes de empezar,<br /><span>hablemos claro.</span></h2><p>¿Tienes otra pregunta? Estamos a un mensaje de distancia.</p><a href={createWhatsAppLink("Preguntas frecuentes de la página principal", "Resolver una consulta sobre Desweb")} target="_blank" rel="noopener noreferrer" className="text-link">Pregúntanos por WhatsApp <ArrowUpRight size={16} /></a></div>
            <div className="faq-list">{faqs.map(([question, answer], i) => <div className={`faq-item ${openFaq === i ? 'faq-open' : ''}`} key={question}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{question}</span><ChevronDown size={19} /></button>{openFaq === i && <p>{answer}</p>}</div>)}</div>
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="container contact-panel">
            <div className="contact-orb contact-orb-one" /><div className="contact-orb contact-orb-two" />
            <SectionEyebrow light>EL SIGUIENTE PASO ES UNA CONVERSACIÓN</SectionEyebrow>
            <h2>¿Qué te gustaría<br /><span>hacer posible?</span></h2>
            <p>Cuéntanos qué quieres mejorar. Juntos podemos encontrar una forma más inteligente de hacerlo.</p>
            <form className="contact-form" onSubmit={submitContact}>
              <div className="contact-form-grid">
                <label>Nombre completo<input name="name" type="text" autoComplete="name" minLength="2" maxLength="120" placeholder="¿Cómo te llamas?" required /></label>
                <label>Empresa <span>(opcional)</span><input name="company" type="text" autoComplete="organization" maxLength="160" placeholder="Nombre de tu empresa" /></label>
                <label>Correo electrónico<input name="email" type="email" autoComplete="email" maxLength="254" placeholder="nombre@empresa.com" required /></label>
                <label>Teléfono / WhatsApp <span>(opcional)</span><input name="phone" type="tel" autoComplete="tel" maxLength="40" placeholder="+57 300 000 0000" /></label>
                <label className="contact-form-full">Servicio de interés
                  <select name="service" defaultValue="">
                    <option value="">Selecciona un servicio</option>
                    <option>Automatización de procesos</option>
                    <option>Desarrollo web</option>
                    <option>Software a medida</option>
                    <option>Aplicaciones empresariales</option>
                    <option>CCTV: instalación y mantenimiento</option>
                    <option>Otro / Asesoría</option>
                  </select>
                </label>
                <label className="contact-form-full">Cuéntanos sobre tu proyecto
                  <textarea name="message" minLength="15" maxLength="4000" rows="5" placeholder="Describe brevemente qué necesitas y qué resultado esperas..." required />
                </label>
                <label className="contact-honeypot" aria-hidden="true">Sitio web<input name="website" type="text" tabIndex="-1" autoComplete="off" /></label>
              </div>
              <div className="contact-form-bottom">
                <p>Al enviar este formulario autorizas a Desweb a contactarte para atender tu solicitud.</p>
                <button className="button button-lime" type="submit" disabled={contactStatus.state === 'sending'}>
                  {contactStatus.state === 'sending' ? 'Enviando...' : 'Enviar solicitud'} <ArrowUpRight size={18} />
                </button>
              </div>
              {contactStatus.message && <p className={`contact-form-status contact-form-${contactStatus.state}`} role="status" aria-live="polite">{contactStatus.message}</p>}
            </form>
            <div className="contact-actions"><a className="button button-outline" href={createWhatsAppLink("Bloque de contacto de la página principal", "Conversar sobre un proyecto o servicio")} target="_blank" rel="noopener noreferrer">Prefiero WhatsApp <ArrowUpRight size={18} /></a><a className="button button-outline" href={EMAIL}>Escríbenos un correo <ArrowUpRight size={18} /></a></div>
            <div className="contact-foot"><span>DESWEB · SOLUCIONES DIGITALES</span><span>{siteConfig.countryLine}</span></div>
            <div className="contact-channels">
              <a href={EMAIL}><Mail size={16} /> {siteConfig.email}</a>
              <a href={`tel:${siteConfig.phoneDisplay.replace(/[^+\d]/g, '')}`}><Phone size={16} /> {siteConfig.phoneDisplay}</a>
              {socialLinks.map(({ key, label, icon: Icon }) => <a key={key} href={siteConfig.social[key]} target="_blank" rel="noopener noreferrer" aria-label={label}><Icon size={17} /> {label}</a>)}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-top"><Brand /><p>Ideas claras. Tecnología útil.<br />Soluciones digitales para avanzar.</p><a href="#inicio" className="back-top">Volver arriba <ArrowUpRight size={15} /></a></div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Desweb. Todos los derechos reservados.</span><div><a href={EMAIL}>{siteConfig.email}</a><a href={createWhatsAppLink("Pie de página de Desweb", "Información general")} target="_blank" rel="noopener noreferrer">WhatsApp</a>{socialLinks.map(({ key, label }) => <a key={key} href={siteConfig.social[key]} target="_blank" rel="noopener noreferrer">{label}</a>)}</div></div>
      </footer>
    </>
  );
}

export default App;