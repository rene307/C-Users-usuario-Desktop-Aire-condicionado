const defaultData = {
  logoTexto: "❄️ AirePro",

  whatsapp: "56912345678",

  tituloPrincipal: "Instalación y Mantención de Aires Acondicionados",

  subtituloPrincipal:
    "Servicio técnico profesional para hogares, oficinas y negocios. Instalamos, reparamos y hacemos mantenciones preventivas.",

  imagenHero:
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1600&q=80",

  textoBotonHero: "Cotizar por WhatsApp",

  tituloServicios: "Nuestros Servicios",

  servicio1Titulo: "Instalación",
  servicio1Texto:
    "Instalación de equipos split, muro, oficina y local comercial.",

  servicio2Titulo: "Mantención",
  servicio2Texto:
    "Limpieza de filtros, revisión general y prevención de fallas.",

  servicio3Titulo: "Reparación",
  servicio3Texto:
    "Diagnóstico y reparación de problemas eléctricos o de funcionamiento.",

  tituloNosotros: "¿Por qué elegirnos?",

  textoNosotros:
    "Somos técnicos especializados en climatización. Trabajamos con responsabilidad, puntualidad y atención personalizada. Entregamos soluciones rápidas y seguras para que tu espacio esté siempre cómodo.",

  tituloContacto: "Agenda tu visita técnica",

  textoContacto:
    "Escríbenos directamente por WhatsApp y solicita tu cotización.",

  textoBotonContacto: "Hablar por WhatsApp",

  footerTexto: "© 2026 AirePro - Servicio de Aires Acondicionados"
};

function getSiteData() {
  const dataGuardada = localStorage.getItem("siteDataAires");

  if (!dataGuardada) {
    return defaultData;
  }

  return {
    ...defaultData,
    ...JSON.parse(dataGuardada)
  };
}

function saveSiteData(data) {
  localStorage.setItem("siteDataAires", JSON.stringify(data));
}

function resetSiteData() {
  localStorage.removeItem("siteDataAires");
}

function limpiarNumeroWhatsapp(numero) {
  return numero.replace(/\D/g, "");
}

function crearLinkWhatsapp(numero, mensaje) {
  const numeroLimpio = limpiarNumeroWhatsapp(numero);

  return `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensaje)}`;
}