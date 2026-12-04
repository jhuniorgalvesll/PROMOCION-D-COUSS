(function () {
  var C = window.INVITACION || {};
  var $ = function (id) { return document.getElementById(id); };

  // Rellenar textos desde config.js
  document.querySelectorAll("[data-f]").forEach(function (el) {
    var v = C[el.getAttribute("data-f")];
    if (v) el.textContent = v;
  });
  $("btnMapa").href = C.mapa || "#";

  // Fotos (o adornos si no hay fotos)
  var fotos = (C.fotos && C.fotos.length) ? C.fotos.slice(0, 2) : [null, null];
  $("polaroids").innerHTML = fotos.map(function (src, i) {
    return '<figure class="polaroid">' + (src
      ? '<img src="' + src + '" alt="Foto de la promoción" loading="lazy">'
      : '<div class="adorno">' + (i ? (C.anio || "2026").slice(-2) : "DC") + "</div>") + "</figure>";
  }).join("");

  // Onda del reproductor
  var onda = "";
  for (var i = 0; i < 34; i++) onda += '<span style="animation-delay:' + (i % 7) * 0.12 + 's;height:' + (25 + (i * 37) % 60) + '%"></span>';
  $("onda").innerHTML = onda;

  // Música
  var audio = $("audio"), player = document.querySelector(".player");
  audio.src = C.musica || "";
  function play() {
    audio.play().then(function () { player.classList.add("playing"); $("play").textContent = "❚❚"; })
      .catch(function () { /* sin archivo de música o bloqueado */ });
  }
  function pause() { audio.pause(); player.classList.remove("playing"); $("play").textContent = "▶"; }
  $("play").onclick = function () { audio.paused ? play() : pause(); };
  $("atras").onclick = function () { audio.currentTime = 0; };
  $("silencio").onclick = function () { audio.muted = !audio.muted; this.textContent = audio.muted ? "🔇" : "🔊"; };

  // Abrir sobre
  $("sobre").onclick = function () {
    $("portada").classList.add("abierta");
    $("invitacion").hidden = false;
    document.body.classList.remove("locked");
    play();
  };
  $("volver").onclick = function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); };

  // Cuenta regresiva
  var meta = new Date(C.fechaISO).getTime();
  function pad(n) { return String(n).padStart(2, "0"); }
  function tick() {
    var r = Math.max(0, meta - Date.now()) / 1000;
    $("d").textContent = Math.floor(r / 86400);
    $("h").textContent = pad(Math.floor(r / 3600) % 24);
    $("m").textContent = pad(Math.floor(r / 60) % 60);
    $("s").textContent = pad(Math.floor(r) % 60);
  }
  tick(); setInterval(tick, 1000);

  // Confirmación por WhatsApp
  $("rsvp").onsubmit = function (e) {
    e.preventDefault();
    var f = new FormData(this);
    var msg = "🎓 *Confirmación – " + (C.promocion || "Promoción") + "*\n" +
      "Nombre: " + f.get("nombre") + "\n" +
      "Respuesta: " + f.get("asiste") + "\n" +
      "Acompañantes: " + f.get("acomp") +
      (f.get("cancion") ? "\nCanción sugerida: " + f.get("cancion") : "");
    window.open("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg), "_blank");
  };

  // Animación al hacer scroll
  var els = document.querySelectorAll("main section > *:not(.stars)");
  els.forEach(function (el) { el.classList.add("reveal"); });
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  els.forEach(function (el) { io.observe(el); });
})();
