// ===============================================================
//  DATOS DE LA INVITACIÓN — cambia aquí los textos, fecha y lugar
// ===============================================================
window.INVITACION = {
  promocion: "Promoción D'COUSS",
  evento: "Fiesta de Promoción",
  colegio: "I.E. “José Abelardo Quiñones Gonzales”",
  anio: "2026",
  frase: "Diferentes caminos, un solo sueño",

  // Fecha y hora (hora de Perú)
  fechaISO: "2026-12-20T19:00:00-05:00",
  duracionHoras: 6,                         // para "Agendar en mi calendario"
  fechaTexto: "Domingo 20 de diciembre",
  horaTexto: "7:00 p.m.",

  // Lugar
  lugar: "Salón de Eventos “Los Laureles”",
  direccion: "Jr. Los Laureles, a espaldas del colegio Leoncio Prado · San Juan Bautista, Ayacucho",
  // Si tienen el enlace exacto de Google Maps, pégalo aquí:
  mapa: "https://www.google.com/maps/search/?api=1&query=Jr.+Los+Laureles,+San+Juan+Bautista,+Ayacucho",
  mapaBusqueda: "Jr. Los Laureles, San Juan Bautista, Ayacucho, Perú",

  // Padrinos y tutor
  padrinos: [
    { rol: "Padrino", nombre: "Eliseo Paucar Pizarro", foto: "assets/padrino.jpg", fotoCompleta: "assets/padrino-completa.jpg" },
    { rol: "Profesor Tutor", nombre: "Segundo Solís Pozo", foto: "assets/tutor.jpg", fotoCompleta: "assets/tutor-completa.jpg" },
  ],

  // Nuestro camino de 1° a 5° (puedes cambiar los textos)
  camino: [
    { anio: "2022", grado: "1° de secundaria", texto: "Empezamos el camino: nuevos compañeros, nuevos sueños." },
    { anio: "2023", grado: "2° de secundaria", texto: "Nos conocimos de verdad y nacieron las amistades." },
    { anio: "2024", grado: "3° de secundaria", texto: "Crecimos juntos entre clases, risas y retos." },
    { anio: "2025", grado: "4° de secundaria", texto: "Soñamos en grande y nos unimos como familia." },
    { anio: "2026", grado: "5° de secundaria", texto: "¡Lo logramos! Somos la Promoción D'COUSS." },
  ],

  // Mensaje de agradecimiento
  agradecimiento: "Gracias a nuestros padres y maestros por su amor, apoyo y enseñanzas. Hoy culminamos una etapa inolvidable, llevando en el corazón cada recuerdo. ¡Gracias por ser parte de este sueño!",

  // Programa de la noche (déjalo vacío [] para ocultar la sección)
  // ej: { hora: "7:00 p.m.", titulo: "Recepción", detalle: "Llegada de invitados" },
  programa: [],

  // Código de vestimenta (déjalo vacío "" para ocultar la sección)
  vestimenta: "",
  vestimentaNota: "",

  // Confirmación por WhatsApp (51 = Perú + número, sin espacios)
  whatsapp: "51927515447",
  fechaLimite: "",                          // ej: "15 de diciembre" (vacío = sin fecha límite)
  maxAcompanantes: 20,                      // acompañantes: libre

  // Canción de fondo: sube el archivo mp3 a assets/ con este nombre
  musica: "assets/musica.mp3",
  tituloCancion: "Die With A Smile",
  artistaCancion: "Lady Gaga & Bruno Mars",

  // Logo (versión dorada para fondo oscuro)
  logo: "assets/logo-oro.png",

  // Fotos de la galería (súbelas a assets/). "texto" es la frase debajo de la foto
  fotos: [
    { src: "assets/foto2.jpg", texto: "¡Somos D'COUSS!" },
    { src: "assets/foto1.jpg", texto: "Diferentes caminos…" },
    { src: "assets/foto3.jpg", texto: "…un solo sueño" },
    { src: "assets/foto4.jpg", texto: "Familia D'COUSS 2026" },
  ],
};
