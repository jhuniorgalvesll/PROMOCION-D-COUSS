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
    { rol: "Padrino", nombre: "Eliseo Paucar Pizarro" },
    { rol: "Tutor", nombre: "Segundo Solís Pozo" },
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

  // Fotos: súbelas a assets/ y escribe sus nombres (deja [] para usar adornos)
  fotos: [], // ej: ["assets/foto1.jpg", "assets/foto2.jpg"]
};
