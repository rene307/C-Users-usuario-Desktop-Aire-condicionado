document.addEventListener("DOMContentLoaded", () => {
  const data = getSiteData();

  document.title = data.logoTexto.replace("❄️", "").trim();

  document.getElementById("logoTexto").textContent = data.logoTexto;

  document.getElementById("tituloPrincipal").textContent = data.tituloPrincipal;
  document.getElementById("subtituloPrincipal").textContent = data.subtituloPrincipal;

  document.getElementById("tituloServicios").textContent = data.tituloServicios;

  document.getElementById("servicio1Titulo").textContent = data.servicio1Titulo;
  document.getElementById("servicio1Texto").textContent = data.servicio1Texto;

  document.getElementById("servicio2Titulo").textContent = data.servicio2Titulo;
  document.getElementById("servicio2Texto").textContent = data.servicio2Texto;

  document.getElementById("servicio3Titulo").textContent = data.servicio3Titulo;
  document.getElementById("servicio3Texto").textContent = data.servicio3Texto;

  document.getElementById("tituloNosotros").textContent = data.tituloNosotros;
  document.getElementById("textoNosotros").textContent = data.textoNosotros;

  document.getElementById("tituloContacto").textContent = data.tituloContacto;
  document.getElementById("textoContacto").textContent = data.textoContacto;

  document.getElementById("footerTexto").textContent = data.footerTexto;

  const hero = document.getElementById("hero");

  hero.style.backgroundImage = `
    linear-gradient(
      rgba(2, 132, 199, 0.75),
      rgba(14, 165, 233, 0.75)
    ),
    url("${data.imagenHero}")
  `;

  const mensajeHero = "Hola, quiero cotizar un servicio de aire acondicionado";
  const mensajeContacto = "Hola, necesito agendar una visita técnica";

  const btnWhatsappHero = document.getElementById("btnWhatsappHero");
  const btnWhatsappContacto = document.getElementById("btnWhatsappContacto");

  btnWhatsappHero.textContent = data.textoBotonHero;
  btnWhatsappContacto.textContent = data.textoBotonContacto;

  btnWhatsappHero.href = crearLinkWhatsapp(data.whatsapp, mensajeHero);
  btnWhatsappContacto.href = crearLinkWhatsapp(data.whatsapp, mensajeContacto);
});