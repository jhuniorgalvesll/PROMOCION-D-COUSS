// ===============================================================
//  DATOS DE LA INVITACIÓN — cambia aquí los textos, fecha y lugar
//  (todo lo marcado con "<- cambiar" son datos de ejemplo)
// ===============================================================
window.INVITACION = {
  promocion: "Promoción D'COUSS",
  colegio: "Nombre del Colegio",            // <- cambiar
  anio: "2026",
  frase: "Juntos cerramos una etapa inolvidable",

  // Fecha y hora del evento (formato: AAAA-MM-DDTHH:MM:SS-05:00 = hora de Perú)
  fechaISO: "2026-12-19T20:00:00-05:00",   // <- cambiar
  duracionHoras: 5,                         // para "Agendar en mi calendario"
  fechaTexto: "Sábado 19 de diciembre",    // <- cambiar
  horaTexto: "8:00 p.m.",                   // <- cambiar

  // Lugar
  lugar: "Auditorio del Colegio",          // <- cambiar
  direccion: "Av. Ejemplo 123, Lima",       // <- cambiar
  mapa: "https://maps.google.com/?q=Plaza+Mayor+de+Lima", // <- enlace de Google Maps
  mapaBusqueda: "Plaza Mayor de Lima",      // <- texto para el mapa dentro de la página

  // Programa de la noche (puedes agregar o quitar filas)
  programa: [                               // <- cambiar
    { hora: "8:00 p.m.", titulo: "Recepción", detalle: "Llegada de invitados y fotos" },
    { hora: "8:30 p.m.", titulo: "Ceremonia", detalle: "Entrega de diplomas y palabras de despedida" },
    { hora: "10:00 p.m.", titulo: "Cena", detalle: "Brindis con familias y profesores" },
    { hora: "11:00 p.m.", titulo: "¡Fiesta!", detalle: "Vals, baile y celebración" },
  ],

  // Código de vestimenta
  vestimenta: "Formal · Elegante",          // <- cambiar
  vestimentaNota: "Te sugerimos tonos azul, plata o negro",

  // Confirmación por WhatsApp (código de país + número, sin + ni espacios)
  whatsapp: "51999999999",                  // <- cambiar
  fechaLimite: "15 de diciembre",           // <- cambiar

  // Canción de fondo: sube el archivo a assets/ con este nombre
  musica: "assets/musica.mp3",
  tituloCancion: "Nuestra canción",

  // Fotos: súbelas a assets/ y escribe sus nombres (deja [] para usar adornos)
  fotos: [], // ej: ["assets/foto1.jpg", "assets/foto2.jpg", "assets/foto3.jpg"]
};
