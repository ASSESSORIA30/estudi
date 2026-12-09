(() => {
  'use strict';
  const es = {
    demo_notice: 'PROPUESTA DE DISEÑO · NOMBRE PROVISIONAL · WEB NO PUBLICADA',
    brand_sub: 'ARQUITECTURA & SERVICIOS TÉCNICOS',
    nav_services: 'Servicios', nav_method: 'Cómo trabajamos', nav_who: 'Para quién', nav_contact: 'Contacto',
    cta_budget: 'Pide presupuesto', hero_label: 'ARQUITECTURA · LLEIDA Y CATALUÑA',
    hero_line1: 'Cada espacio', hero_line2: 'tiene una', hero_line3: 'posibilidad.',
    hero_desc: 'La convertimos en un proyecto viable. Desde cambios de uso hasta certificados técnicos, damos forma a las ideas y respuesta a los trámites.',
    hero_button: 'Hablemos de tu proyecto', hero_secondary: 'Descubre los servicios',
    hero_audience: 'Para particulares, inmobiliarias, empresas y otros estudios.', hero_side: 'ESTUDIO DE ARQUITECTURA / 2026',
    services_eyebrow: 'QUÉ PODEMOS HACER POR TI', services_title: 'Todo lo que un espacio<br/>necesita para avanzar.',
    services_desc: 'Una visión arquitectónica completa, desde la primera consulta hasta la documentación final.',
    cat_projects: 'PROYECTOS', cat_certificates: 'CERTIFICACIONES', cat_inspections: 'INSPECCIONES', cat_professionals: 'PROFESIONALES', cat_visual: 'VISUALIZACIÓN',
    s1_title: 'Cambios de uso de<br/>local a vivienda', s1_desc: 'Estudio de viabilidad urbanística, proyecto y apoyo en la tramitación.',
    s2_title: 'Reformas y<br/>ampliaciones', s2_desc: 'Proyectos de reforma, redistribuciones y ampliaciones adaptados a cada inmueble.',
    s3_title: 'Cédulas y certificados<br/>energéticos', s3_desc: 'Inspecciones, documentación y tramitación de certificados para inmuebles.',
    s4_title: 'Inspecciones técnicas<br/>de edificios (ITE)', s4_desc: 'Evaluación del estado de los edificios y preparación de informes técnicos.',
    s5_title: 'Apoyo externo a<br/>estudios de arquitectura', s5_desc: 'Dibujo técnico, modelado BIM, mediciones y documentación para otros equipos.',
    s6_title: 'Renders 3D y visualización<br/>arquitectónica', s6_desc: 'Imágenes realistas y representaciones 3D para comunicar, presentar y comercializar proyectos.',
    discover_service: 'Consultar servicio',
    statement_label: 'PENSAMOS MÁS ALLÁ DEL PLANO', statement_1: 'Una buena decisión', statement_2: 'cambia todo el espacio.', statement_cta: '¿Tienes una idea? Hablemos',
    method_eyebrow: 'NUESTRO PROCESO', method_title: 'Claro desde el primer día.', method_desc: 'Un proceso sencillo para saber qué necesita tu inmueble y cuál es el siguiente paso.',
    step1_title: 'Nos cuentas el caso', step1_desc: 'Nos envías la ubicación, fotos o documentación disponible.',
    step2_title: 'Lo estudiamos y presupuestamos', step2_desc: 'Revisamos la información y definimos el alcance del trabajo y los honorarios.',
    step3_title: 'Desarrollamos la solución', step3_desc: 'Preparamos el proyecto, informe o certificado y gestionamos los pasos acordados.',
    audience_eyebrow: 'PARA QUIÉN TRABAJAMOS', audience_title: 'Un estudio. Muchas formas<br/>de colaborar.',
    a1_title: 'Particulares y propietarios', a1_desc: 'Para transformar, reformar o poner en regla una vivienda o un local.',
    a2_title: 'Inmobiliarias y administradores', a2_desc: 'Para resolver necesidades técnicas con agilidad y un interlocutor único.',
    a3_title: 'Arquitectos y constructoras', a3_desc: 'Para reforzar equipos de proyecto y agilizar la producción técnica.',
    contact_eyebrow: '¿EMPEZAMOS?', contact_title1: 'Hablemos de', contact_title2: 'tu proyecto.',
    contact_desc: 'Cuéntanos brevemente qué necesitas y prepararemos una propuesta adaptada a tu caso.',
    contact_location: 'Atención en Lleida, Cataluña y apoyo técnico a distancia.', form_heading: 'SOLICITUD DE PRESUPUESTO',
    field_name: 'Nombre y apellidos *', field_email: 'Correo electrónico *', field_service: 'Servicio que necesitas *',
    field_select: 'Selecciona un servicio', field_city: 'Municipio del inmueble', field_message: 'Cuéntanos tu proyecto *',
    s1_select: 'Cambio de uso de local', s2_select: 'Reformas y ampliaciones', s3_select: 'Cédulas y certificados', s4_select: 'Inspección ITE', s5_select: 'Externalización técnica', s6_select: 'Renders 3D',
    form_demo: 'Versión de demostración: este formulario todavía no envía datos. Hay que conectarlo al sistema de contactos y publicar los avisos legales y de privacidad.',
    form_submit: 'Preparar solicitud', footer_desc: 'Arquitectura y servicios técnicos.<br/>Desde Lleida, para cada proyecto.',
    footer_provisional: 'Marca provisional.', footer_images: 'Imágenes de referencia. No son proyectos atribuidos al estudio.', footer_up: 'Volver arriba ↑'
  };
  const originals = new Map([...document.querySelectorAll('[data-i18n]')].map(el => [el, el.innerHTML]));
  const languageButtons = [...document.querySelectorAll('.lang-btn')];
  let language = 'ca';
  const form = document.getElementById('inquiry-form');
  const feedback = document.getElementById('form-feedback');
  const select = document.getElementById('service-select');
  const menuButton = document.querySelector('.mobile-toggle');
  const menu = document.getElementById('mobile-menu');

  function updateLanguage(lang, updateAddress = true) {
    language = lang === 'es' ? 'es' : 'ca';
    for (const [el, original] of originals.entries()) {
      el.innerHTML = language === 'es' ? (es[el.dataset.i18n] ?? original) : original;
    }
    languageButtons.forEach(btn => {
      const active = btn.dataset.lang === language;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    document.documentElement.lang = language;
    document.title = language === 'es' ? "L'ESTUDI — Arquitectura y servicios técnicos" : "L'ESTUDI — Arquitectura i serveis tècnics";
    const ticker = document.querySelectorAll('.service-ticker-track > span');
    const words = language === 'es' ? ['CAMBIOS DE USO', 'REFORMAS', 'CERTIFICADOS', 'ITE', 'APOYO A ESTUDIOS', 'RENDERS 3D'] : ["CANVIS D'ÚS", 'REFORMES', 'CERTIFICATS', 'ITE', 'SUPORT A ESTUDIS', 'RENDERS 3D'];
    ticker.forEach((element, index) => {element.textContent = words[index % words.length];});
    const description = document.querySelector('meta[name=description]');
    description.content = language === 'es' ? "L'ESTUDI. Arquitectura y servicios técnicos en Lleida: cambios de uso, reformas, cédulas, certificados energéticos, ITE, apoyo técnico y renders 3D." : "L'ESTUDI. Arquitectura i serveis tècnics a Lleida: canvis d'ús, reformes, cèdules, certificats energètics, ITE, suport tècnic i renders 3D.";
    feedback.textContent = '';
    if (updateAddress) {
      const url = new URL(window.location.href);
      if (language === 'es') url.searchParams.set('lang', 'es'); else url.searchParams.delete('lang');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    }
  }
  languageButtons.forEach(btn => btn.addEventListener('click', () => updateLanguage(btn.dataset.lang)));
  function closeMenu() { menu.hidden = true; menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', language === 'es' ? 'Abrir menú' : 'Obre el menú'); }
  menuButton.addEventListener('click', () => {
    const open = menu.hidden;
    menu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? (language === 'es' ? 'Cerrar menú' : 'Tanca el menú') : (language === 'es' ? 'Abrir menú' : 'Obre el menú'));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  const allowedServices = ['canvis-us','reformes','certificats','ite','externalitzacio','renders'];
  function pickService(service) {
    if (!allowedServices.includes(service)) return;
    select.value = service;
    const url = new URL(window.location.href);
    url.searchParams.set('servei', service);
    url.hash = 'contacte';
    history.replaceState(null, '', url.pathname + url.search + url.hash);
    document.getElementById('contacte').scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
  }
  document.querySelectorAll('[data-pick]').forEach(button => button.addEventListener('click', () => pickService(button.dataset.pick)));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    feedback.textContent = language === 'es'
      ? 'Esta es una demostración: tus datos no se han enviado ni guardado. Conectaremos el formulario antes de publicar la web.'
      : 'Aquesta és una demostració: les teves dades no s’han enviat ni desat. Connectarem el formulari abans de publicar la web.';
  });
  const params = new URLSearchParams(location.search);
  updateLanguage(params.get('lang') === 'es' ? 'es' : 'ca', false);
  const initialService = params.get('servei');
  if (allowedServices.includes(initialService)) select.value = initialService;
  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
