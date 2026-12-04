(function () {
  "use strict";
  var C = window.INVITACION || {};
  var $ = function (id) { return document.getElementById(id); };
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var espera = function (ms) { return new Promise(function (r) { setTimeout(r, quieto ? Math.min(ms, 60) : ms); }); };

  /* ---------------- Textos desde config.js ---------------- */
  document.querySelectorAll("[data-f]").forEach(function (el) {
    var v = C[el.getAttribute("data-f")];
    if (v) el.textContent = v;
  });
  $("btnMapa").href = C.mapa || "#";

  function enLetras(el, clase) {
    var i = 0;
    el.innerHTML = el.textContent.split(" ").map(function (pal) {
      return '<span class="pal">' + pal.split("").map(function (c) {
        return '<span class="' + clase + '" style="--i:' + (i++) + '">' + esc(c) + "</span>";
      }).join("") + "</span>";
    }).join(" ");
  }
  // Invitación personalizada: ?para=Nombre
  var para = "";
  try { para = (new URLSearchParams(location.search).get("para") || "").trim().slice(0, 60); } catch (e) {}
  if (para) {
    document.querySelector(".etiqueta").textContent = para + ", tienes una invitación especial";
    $("dNombre").textContent = para;
    document.title = para + " · Invitación D'COUSS 2026";
  }
  enLetras(document.querySelector(".etiqueta"), "ch");

  /* ---------------- Mensajes de WhatsApp ---------------- */
  var LINEA = "━━━━━━━━━━━━━━━";
  var base0 = location.origin + location.pathname;
  // api.whatsapp.com conserva bien los emojis (wa.me los daña en WhatsApp Web)
  function waLink(tel, texto) {
    return "https://api.whatsapp.com/send?" + (tel ? "phone=" + tel + "&" : "") + "text=" + encodeURIComponent(texto);
  }
  function textoInvitacion(nombre, enlace) {
    var L = ["🎓✨ *¡ESTÁS INVITADO!* ✨🎓", ""];
    if (nombre) L.push("Hola *" + nombre + "* 👋", "");
    L.push("La *" + (C.promocion || "Promoción") + " " + (C.anio || "") + "* del " + (C.colegio || "colegio") +
      " tiene el honor de invitarte a nuestra *" + (C.evento || "Fiesta de Promoción") + "* 🎉", "");
    L.push(LINEA, "📅 *Fecha:* " + (C.fechaTexto || ""), "🕖 *Hora:* " + (C.horaTexto || ""), "📍 *Lugar:* " + (C.lugar || ""));
    if (C.direccion) L.push("🗺 " + C.direccion);
    L.push(LINEA, "");
    if (C.frase) L.push("_“" + C.frase + "”_", "");
    if (enlace) L.push("👉 *Abre tu invitación y confirma tu asistencia aquí:*", enlace, "");
    L.push("¡Te esperamos! 🐆💛");
    return L.join("\n");
  }

  /* ---------------- Lienzos ---------------- */
  var dpr = Math.min(window.devicePixelRatio || 1, 2), W = 0, H = 0;
  var cP = $("polvo"), xP = cP.getContext("2d"), cF = $("fx"), xF = cF.getContext("2d");
  function medir() {
    W = window.innerWidth; H = window.innerHeight;
    [cP, cF].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); });
  }
  medir(); window.addEventListener("resize", medir);

  // Polvo dorado y plateado que sube
  var motas = [];
  function mota(y) { return { x: Math.random() * W, y: y == null ? Math.random() * H : y, r: Math.random() * 1.8 + .4, v: Math.random() * .4 + .12, f: Math.random() * 7, oro: Math.random() < .35 }; }
  for (var i = 0; i < (W < 600 ? 60 : 100); i++) motas.push(mota());
  function dibujarPolvo(t) {
    xP.clearRect(0, 0, W, H);
    motas.forEach(function (p) {
      p.y -= p.v; p.x += Math.sin(t / 1400 + p.f) * .3;
      if (p.y < -10) Object.assign(p, mota(H + 10));
      var a = .3 + .7 * Math.abs(Math.sin(t / 800 + p.f));
      xP.fillStyle = p.oro ? "rgba(255,230,160," + a + ")" : "rgba(232,236,246," + a + ")";
      xP.beginPath(); xP.arc(p.x, p.y, p.r, 0, 7); xP.fill();
    });
  }

  // Efectos: fuegos artificiales, confeti, birretes y chispas
  var piezas = [];
  var COL = ["#fff3c4", "#e6c260", "#ffffff", "#b9c2d8", "#8fb3ff", "#ffd27a"];
  var CONF = ["#e6c260", "#fff3c4", "#ffffff", "#b9c2d8", "#2a3a85", "#b8862b", "#8fb3ff"];

  function cohete(x, yFin) {
    piezas.push({ t: "cohete", x: x, y: H + 10, vx: (Math.random() - .5) * 1.5, vy: -(Math.sqrt(2 * .18 * (H - yFin)) || 10), yFin: yFin, col: COL[Math.random() * COL.length | 0] });
  }
  function explotar(x, y, col) {
    var n = W < 600 ? 60 : 90, anillo = Math.random() < .3;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2, v = anillo ? 4.2 : Math.random() * 4.5 + 1;
      piezas.push({ t: "chispa", x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, dec: Math.random() * .012 + .012, col: Math.random() < .25 ? "#ffffff" : col, r: Math.random() * 1.6 + 1.2 });
    }
    piezas.push({ t: "luz", x: x, y: y, vida: 1, col: col });
  }
  function fuegos(n) {
    if (quieto) return;
    for (var i = 0; i < n; i++) (function (k) {
      setTimeout(function () { cohete(W * (.15 + Math.random() * .7), H * (.12 + Math.random() * .3)); }, k * 280);
    })(i);
  }
  function confeti(x, y, n, abanico, fuerza) {
    if (quieto) return;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI / 2 + (Math.random() - .5) * abanico, v = Math.random() * fuerza + fuerza * .5;
      piezas.push({ t: "conf", x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, w: Math.random() * 8 + 5, h: Math.random() * 5 + 3,
        rot: Math.random() * 6, vr: (Math.random() - .5) * .35, col: CONF[i % CONF.length], circ: i % 4 === 0 });
    }
  }
  function lanzarBirretes(n) {
    if (quieto) return;
    for (var i = 0; i < n; i++) {
      piezas.push({ t: "birrete", x: W * (.1 + Math.random() * .8), y: H + 30, vx: (Math.random() - .5) * 3, vy: -(Math.random() * 6 + 13),
        rot: Math.random() * 2 - 1, vr: (Math.random() - .5) * .25, s: Math.random() * 10 + 22 });
    }
  }
  function dibBirrete(c, s) {
    c.fillStyle = "#121a44"; c.strokeStyle = "#e6c260"; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(0, -s * .45); c.lineTo(s, 0); c.lineTo(0, s * .45); c.lineTo(-s, 0); c.closePath(); c.fill(); c.stroke();
    c.fillRect(-s * .45, s * .05, s * .9, s * .5);
    c.strokeStyle = "#e6c260"; c.lineWidth = 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(s * .7, s * .25); c.lineTo(s * .7, s * .8); c.stroke();
    c.fillStyle = "#e6c260"; c.beginPath(); c.arc(s * .7, s * .85, 3, 0, 7); c.fill();
  }
  function estrella(c, x, y, r) {
    c.beginPath(); c.moveTo(x, y - r * 2); c.quadraticCurveTo(x, y, x + r * 2, y); c.quadraticCurveTo(x, y, x, y + r * 2);
    c.quadraticCurveTo(x, y, x - r * 2, y); c.quadraticCurveTo(x, y, x, y - r * 2); c.fill();
  }
  function dibujarFx() {
    xF.clearRect(0, 0, W, H);
    for (var i = piezas.length - 1; i >= 0; i--) {
      var p = piezas[i];
      if (p.t === "cohete") {
        p.x += p.vx; p.y += p.vy; p.vy += .18;
        xF.fillStyle = "rgba(255,240,200,.9)"; xF.beginPath(); xF.arc(p.x, p.y, 2.2, 0, 7); xF.fill();
        piezas.push({ t: "chispa", x: p.x, y: p.y + 4, vx: (Math.random() - .5) * .6, vy: 1, vida: .6, dec: .03, col: "#ffd27a", r: 1.2 });
        if (p.vy >= -.5 || p.y <= p.yFin) { piezas.splice(i, 1); explotar(p.x, p.y, p.col); }
        continue;
      }
      if (p.t === "chispa") {
        p.x += p.vx; p.y += p.vy; p.vx *= .97; p.vy = p.vy * .97 + .06; p.vida -= p.dec;
        if (p.vida <= 0) { piezas.splice(i, 1); continue; }
        xF.globalAlpha = Math.max(p.vida, 0); xF.fillStyle = p.col;
        if (p.r > 2.2) estrella(xF, p.x, p.y, p.r * p.vida + .4); else { xF.beginPath(); xF.arc(p.x, p.y, p.r, 0, 7); xF.fill(); }
        xF.globalAlpha = 1; continue;
      }
      if (p.t === "luz") {
        p.vida -= .05; if (p.vida <= 0) { piezas.splice(i, 1); continue; }
        var g = xF.createRadialGradient(p.x, p.y, 0, p.x, p.y, 120);
        g.addColorStop(0, "rgba(255,240,200," + p.vida * .35 + ")"); g.addColorStop(1, "rgba(255,240,200,0)");
        xF.fillStyle = g; xF.fillRect(p.x - 120, p.y - 120, 240, 240); continue;
      }
      // confeti y birretes
      p.vy += p.t === "birrete" ? .28 : .2; p.vx *= .99; if (p.t === "conf") p.vy *= .985;
      p.x += p.vx + (p.t === "conf" ? Math.sin(p.rot) * .7 : 0); p.y += p.vy; p.rot += p.vr;
      if (p.explota && p.vy > 0) { piezas.splice(i, 1); confeti(p.x, p.y, 36, 6.3, 5); continue; }
      if (p.y > H + 60) { piezas.splice(i, 1); continue; }
      xF.save(); xF.translate(p.x, p.y); xF.rotate(p.rot);
      if (p.t === "birrete") dibBirrete(xF, p.s);
      else { xF.fillStyle = p.col; if (p.circ) { xF.beginPath(); xF.arc(0, 0, p.h * .7, 0, 7); xF.fill(); } else { xF.scale(1, Math.cos(p.rot * 2)); xF.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); } }
      xF.restore();
    }
  }
  // chispas al tocar
  window.addEventListener("pointerdown", function (e) {
    if (quieto) return;
    for (var i = 0; i < 12; i++) {
      var a = Math.random() * 7, v = Math.random() * 3 + 1;
      piezas.push({ t: "chispa", x: e.clientX, y: e.clientY, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, vida: 1, dec: .025, col: i % 2 ? "#fff3c4" : "#ffffff", r: Math.random() * 1.5 + 2.3 });
    }
  });

  function bucle(t) {
    dibujarPolvo(t);
    if (piezas.length || xF._sucio) { dibujarFx(); xF._sucio = piezas.length > 0; }
    requestAnimationFrame(bucle);
  }
  requestAnimationFrame(bucle);

  /* ---------------- Música ---------------- */
  var audio = $("audio"), player = $("player");
  audio.src = C.musica || "";
  var hayMusica = true;
  audio.addEventListener("error", function () { hayMusica = false; $("notaMusica").hidden = false; });
  function iconos(sonando) {
    var ref = sonando ? "#i-pausa" : "#i-play";
    document.querySelectorAll("#play use, #bMusica use").forEach(function (u) { u.setAttribute("href", ref); });
    player.classList.toggle("playing", sonando);
    $("bMusica").classList.toggle("sonando", sonando);
  }
  function play(callado) {
    var p = audio.play();
    if (p && p.then) p.then(function () { iconos(true); }).catch(function () { if (!callado && (!hayMusica || audio.error)) aviso("Pronto agregaremos nuestra canción 🎶"); });
  }
  function pausa() { audio.pause(); iconos(false); }
  function alternar() { audio.paused ? play(false) : pausa(); }
  $("play").onclick = alternar; $("bMusica").onclick = alternar;

  /* ---------------- Entrada de celebración ---------------- */
  var ent = $("entrada"), abierto = false;
  async function abrir() {
    if (abierto) return; abierto = true;
    play(true);
    try { navigator.vibrate && navigator.vibrate(40); } catch (e) {}
    ent.classList.add("abriendo");
    await espera(1600);
    ent.classList.add("cuenta", "desfilando");
    await espera(1700);
    var num = $("num");
    for (var n = 3; n >= 1; n--) {
      num.textContent = n; num.className = ""; void num.offsetWidth; num.className = "go";
      ent.classList.remove("anillo"); void ent.offsetWidth; ent.classList.add("anillo");
      confeti(W / 2, H / 2, 14, 7, 6);
      await espera(800);
    }
    ent.classList.add("cerrar", "feliz", "destello", "ruge");
    if (window.DC && DC.rugir) DC.rugir();
    try { navigator.vibrate && navigator.vibrate([80, 40, 160]); } catch (e) {}
    fuegos(5); confeti(W / 2, H * .6, 160, 2.4, 13);
    await espera(2000);
    $("inv").hidden = false;
    document.body.classList.remove("locked");
    window.scrollTo(0, 0);
    ent.classList.add("fin");
    document.body.classList.add("listo");
    lanzarBirretes(W < 600 ? 9 : 14);
    confeti(0, H, 60, 1.2, 14); confeti(W, H, 60, 1.2, 14);
    observar();
    setTimeout(function () { $("barra").hidden = false; requestAnimationFrame(function () { $("barra").classList.add("on"); }); }, 1600);
    await espera(1600);
    ent.style.display = "none";
    iniciarFuegosPortada();
  }
  $("sobre").onclick = abrir; $("toca").onclick = abrir;

  // Fuegos artificiales de vez en cuando mientras se ve la portada
  function iniciarFuegosPortada() {
    if (quieto) return;
    setInterval(function () {
      if (document.hidden || window.scrollY > H * .5) return;
      cohete(W * (.15 + Math.random() * .7), H * (.1 + Math.random() * .25));
    }, 2600);
  }

  // Tocar el logo: rugido (sacudida) + fuegos
  $("logoHero").addEventListener("click", function () {
    var el = this; el.classList.remove("rugido"); void el.offsetWidth; el.classList.add("rugido");
    try { navigator.vibrate && navigator.vibrate([30, 40, 60]); } catch (e) {}
    fuegos(3); confeti(W / 2, H * .45, 70, 6.3, 8);
  });

  /* ---------------- Globos ---------------- */
  var globos = "", tonos = ["#e6c260", "#b9c2d8", "#ffffff", "#2a3a85", "#fff3c4"];
  for (var g = 0; g < 9; g++) {
    var col = tonos[g % tonos.length];
    globos += '<span class="globo" style="left:' + (4 + g * 11) + '%;background:radial-gradient(circle at 35% 30%,#ffffffaa,' + col + ' 45%,' + col + ');animation-duration:' + (14 + (g * 7) % 9) + 's;animation-delay:' + (-(g * 2.3)) + 's;transform:scale(' + (.6 + (g % 3) * .2) + ')"></span>';
  }
  $("globos").innerHTML = globos;

  /* ---------------- Cuenta regresiva ---------------- */
  var meta = new Date(C.fechaISO).getTime();
  function pad(n) { return String(n).padStart(2, "0"); }
  function poner(id, v) {
    var el = $(id); if (el.textContent === v) return;
    el.textContent = v; el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip");
  }
  function tick() {
    var r = Math.max(0, meta - Date.now()) / 1000;
    poner("d", String(Math.floor(r / 86400))); poner("h", pad(Math.floor(r / 3600) % 24));
    poner("m", pad(Math.floor(r / 60) % 60)); poner("s", pad(Math.floor(r) % 60));
  }
  tick(); setInterval(tick, 1000);

  /* ---------------- Galería ---------------- */
  var fotos = (C.fotos && C.fotos.length) ? C.fotos : null;
  var adornos = [
    { html: '<img class="logo-slide" src="' + esc(C.logo || "assets/logo-oro.png") + '" alt="Logo D\'COUSS">', cap: "Promoción D'COUSS" },
    { html: '<svg viewBox="0 0 64 44"><use href="#i-birrete"/></svg>', cap: "Clase " + (C.anio || "2026") },
    { html: "<b>" + esc(String(C.anio || "2026")) + "</b>", cap: "Una etapa inolvidable" },
    { html: '<svg viewBox="0 0 24 24" style="width:70px;height:70px"><use href="#i-chispa"/></svg>', cap: "¡Lo logramos!" },
  ];
  var slides = fotos ? [adornos[0]].concat(fotos.map(function (f) { return typeof f === "string" ? { img: f, cap: "" } : { img: f.src, cap: f.texto || "" }; })) : adornos;
  $("pista").innerHTML = slides.map(function (s, i) {
    var r = (i % 2 ? 3 : -3) + "deg";
    return '<figure class="foto" style="--r:' + r + '" data-i="' + i + '">' +
      (s.img ? '<img class="real" src="' + esc(encodeURI(s.img)) + '" alt="Foto de la promoción ' + i + '" loading="lazy">' : '<div class="adorno">' + s.html + "</div>") +
      "<figcaption>" + esc(s.cap) + "</figcaption></figure>";
  }).join("");
  $("puntos").innerHTML = slides.map(function () { return "<span></span>"; }).join("");
  var pista = $("pista"), figs = pista.querySelectorAll(".foto"), puntos = $("puntos").children, actual = 0, tocado = false;
  function marcar() {
    var centro = pista.scrollLeft + pista.clientWidth / 2, mejor = 0, dist = 1e9;
    figs.forEach(function (f, i) { var d = Math.abs(f.offsetLeft + f.offsetWidth / 2 - centro); if (d < dist) { dist = d; mejor = i; } });
    actual = mejor;
    figs.forEach(function (f, i) { f.classList.toggle("activa", i === mejor); puntos[i].classList.toggle("on", i === mejor); });
  }
  function ir(i) {
    actual = (i + figs.length) % figs.length;
    var f = figs[actual];
    pista.scrollTo({ left: f.offsetLeft - (pista.clientWidth - f.offsetWidth) / 2, behavior: "smooth" });
  }
  pista.addEventListener("scroll", function () { requestAnimationFrame(marcar); }, { passive: true });
  pista.addEventListener("pointerdown", function () { tocado = true; });
  $("prev").onclick = function () { tocado = true; ir(actual - 1); };
  $("next").onclick = function () { tocado = true; ir(actual + 1); };
  $("galeria").addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") ir(actual - 1); if (e.key === "ArrowRight") ir(actual + 1); });
  setInterval(function () { if (!tocado && !document.hidden && document.body.classList.contains("listo")) ir(actual + 1); }, 3800);
  marcar();
  pista.addEventListener("click", function (e) {
    var f = e.target.closest(".foto"); if (!f) return;
    $("visorCont").innerHTML = ""; $("visorCont").appendChild(f.cloneNode(true));
    $("visor").hidden = false;
  });
  $("cerrarVisor").onclick = function () { $("visor").hidden = true; };
  $("visor").addEventListener("click", function (e) { if (e.target === this) this.hidden = true; });

  /* ---------------- Programa ---------------- */
  $("programa").innerHTML = (C.programa || []).map(function (p, i) {
    return '<li class="hito" style="transition-delay:' + (i * .08) + 's"><time>' + esc(p.hora) + "</time><h3>" + esc(p.titulo) + "</h3><p>" + esc(p.detalle) + "</p></li>";
  }).join("");

  if (!(C.programa && C.programa.length)) $("seccionPrograma").hidden = true;
  if (!C.vestimenta) $("vestimenta").hidden = true;

  /* ---------------- Padrinos y agradecimiento ---------------- */
  $("listaPadrinos").innerHTML = (C.padrinos || []).map(function (p, i) {
    var cara = p.foto
      ? '<button class="p-foto" data-full="' + esc(p.fotoCompleta || p.foto) + '" aria-label="Ver foto de ' + esc(p.nombre) + '"><img src="' + esc(p.foto) + '" alt="' + esc(p.nombre) + '"></button>'
      : '<span class="p-ini">' + esc(p.nombre.split(" ").slice(0, 2).map(function (w) { return w[0]; }).join("")) + "</span>";
    return '<div class="padrino' + (p.foto ? " con-foto" : "") + '" data-anim="up" style="transition-delay:' + i * .15 + 's">' + cara +
      "<small>" + esc(p.rol) + "</small><p>" + esc(p.nombre) + "</p></div>";
  }).join("");
  if (!(C.padrinos && C.padrinos.length)) $("padrinos").hidden = true;
  $("listaPadrinos").addEventListener("click", function (e) {
    var b = e.target.closest(".p-foto"); if (!b) return;
    $("visorCont").innerHTML = '<figure class="foto"><img class="real" src="' + esc(b.getAttribute("data-full")) + '" alt=""><figcaption>' +
      esc(b.parentNode.querySelector("p").textContent) + "</figcaption></figure>";
    $("visor").hidden = false;
  });
  $("citaTxt").innerHTML = String(C.agradecimiento || "").split(" ").map(function (w, i) {
    return '<span style="transition-delay:' + (i * .06).toFixed(2) + 's">' + esc(w) + "</span>";
  }).join(" ");
  if (!C.agradecimiento) $("gracias").hidden = true;
  if (C.fechaLimite) $("limite").textContent = "Confirma antes del " + C.fechaLimite + ".";

  /* ---------------- Calendario ---------------- */
  var ini = new Date(C.fechaISO), fin = new Date(ini.getTime() + (C.duracionHoras || 4) * 3600000);
  var fmt = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
  var titulo = (C.evento || "Graduación") + " " + (C.promocion || "");
  var lugarTxt = [C.lugar, C.direccion].filter(Boolean).join(", ");
  $("gcal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(titulo) +
    "&dates=" + fmt(ini) + "/" + fmt(fin) + "&location=" + encodeURIComponent(lugarTxt) + "&details=" + encodeURIComponent("¡Te esperamos! " + location.href);
  $("ics").onclick = function () {
    var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//DCOUSS//Invitacion//ES", "BEGIN:VEVENT", "UID:" + fmt(ini) + "@dcouss",
      "DTSTAMP:" + fmt(new Date()), "DTSTART:" + fmt(ini), "DTEND:" + fmt(fin), "SUMMARY:" + titulo, "LOCATION:" + lugarTxt,
      "DESCRIPTION:¡Te esperamos!", "BEGIN:VALARM", "TRIGGER:-P1D", "ACTION:DISPLAY", "DESCRIPTION:Mañana es la " + (C.evento || "graduación"), "END:VALARM",
      "END:VEVENT", "END:VCALENDAR"].join("\r\n");
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
    a.download = "graduacion-dcouss.ics"; document.body.appendChild(a); a.click(); a.remove();
    aviso("📅 Evento descargado: ábrelo para agregarlo a tu calendario");
  };

  /* ---------------- Mapa ---------------- */
  var mapaCargado = false;
  function cargarMapa() {
    if (mapaCargado || !C.mapaBusqueda) return; mapaCargado = true;
    var f = document.createElement("iframe");
    f.title = "Mapa del lugar"; f.loading = "lazy"; f.referrerPolicy = "no-referrer-when-downgrade";
    f.src = "https://www.google.com/maps?q=" + encodeURIComponent(C.mapaBusqueda) + "&output=embed";
    f.onload = function () { $("mapa").classList.add("cargado"); };
    $("mapa").appendChild(f);
  }

  /* ---------------- Compartir ---------------- */
  $("bCompartir").onclick = function () {
    var datos = { title: titulo, text: textoInvitacion("", ""), url: base0 };
    if (navigator.share) { navigator.share(datos).catch(function () {}); return; }
    window.open(waLink("", textoInvitacion("", base0)), "_blank");
  };

  /* ---------------- Formulario ---------------- */
  var acomp = 0;
  function setAcomp(v) { acomp = Math.max(0, Math.min(C.maxAcompanantes || 10, v)); var o = $("acomp"); o.textContent = acomp; o.classList.remove("pop"); void o.offsetWidth; o.classList.add("pop"); }
  $("mas").onclick = function () { setAcomp(acomp + 1); };
  $("menos").onclick = function () { setAcomp(acomp - 1); };
  $("rsvp").onsubmit = function (e) {
    e.preventDefault();
    var f = new FormData(this);
    var vaSi = String(f.get("asiste")).indexOf("Sí") >= 0;
    var nombre = String(f.get("nombre") || "").trim(), cancion = String(f.get("cancion") || "").trim(), mensaje = String(f.get("mensaje") || "").trim();
    var L = [
      "🎓 *CONFIRMACIÓN DE ASISTENCIA* 🎓",
      "*" + (C.evento || "Fiesta de Promoción") + " " + String(C.promocion || "").replace(/^Promoción\s*/i, "") + " " + (C.anio || "") + "*",
      LINEA,
      "👤 *Invitado:* " + nombre,
      vaSi ? "✅ *Asistencia:* ¡Sí, ahí estaré!" : "❌ *Asistencia:* No podré asistir"
    ];
    if (para) L.push("💌 *Invitación para:* " + para);
    if (vaSi) {
      L.push("👥 *Acompañantes:* " + acomp);
      L.push("🎉 *Total de personas:* " + (acomp + 1));
    }
    if (cancion) L.push("🎵 *Canción sugerida:* " + cancion);
    if (mensaje) L.push("💬 *Mensaje para la promo:*", "_" + mensaje.replace(/[_*]/g, "") + "_");
    L.push(LINEA);
    if (vaSi) L.push("📅 " + (C.fechaTexto || "") + " · " + (C.horaTexto || ""), "📍 " + (C.lugar || ""));
    L.push("", "_Enviado desde la invitación digital D'COUSS_ 🐆");
    var url = waLink(C.whatsapp, L.join("\n"));
    var w = window.open(url, "_blank"); if (!w) location.href = url;
    $("ok").hidden = false;
    var r = this.getBoundingClientRect();
    var si = String(f.get("asiste")).indexOf("Sí") >= 0;
    if (si) { confeti(r.left + r.width / 2, Math.min(r.bottom, H) - 40, 120, 2, 12); fuegos(3); }
    document.dispatchEvent(new CustomEvent("dc:confirmado", { detail: { si: si } }));
  };

  /* ---------------- Final ---------------- */
  $("fuegos").onclick = function () { fuegos(7); lanzarBirretes(6); };

  /* ---------------- Avisos ---------------- */
  var tAviso;
  function aviso(txt) { var t = $("toast"); t.textContent = txt; t.classList.add("on"); clearTimeout(tAviso); tAviso = setTimeout(function () { t.classList.remove("on"); }, 3000); }

  /* ---------------- Scroll: apariciones, línea de tiempo, parallax ---------------- */
  function observar() {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("visible"); io.unobserve(en.target);
        if (en.target.closest("#ubicacion")) cargarMapa();
      });
    }, { threshold: .15, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll("[data-anim], .hito, .cita, .pergamino, .numeros").forEach(function (el) { io.observe(el); });
  }
  var lt = $("programa"), rayos = document.querySelector(".rayos"), sello = $("logoHero"), pend = false;
  window.addEventListener("scroll", function () {
    if (pend) return; pend = true;
    requestAnimationFrame(function () {
      pend = false;
      var y = window.scrollY;
      if (y < H * 1.2) { rayos.style.translate = "0 " + y * .35 + "px"; sello.style.translate = "0 " + y * .2 + "px"; }
      var r = lt.getBoundingClientRect(), p = (H * .7 - r.top) / r.height;
      lt.style.setProperty("--prog", Math.max(0, Math.min(1, p)) * 100 + "%");
    });
  }, { passive: true });

  // Inclinación 3D de las tarjetas al mover el dedo o el mouse
  if (!quieto) document.querySelectorAll(".fecha-card,.vest,.mapa-card,.player").forEach(function (el) {
    el.addEventListener("pointermove", function (e) {
      if (!el.classList.contains("visible")) return;
      var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = "perspective(800px) rotateY(" + x * 10 + "deg) rotateX(" + (-y * 10) + "deg)";
    });
    el.addEventListener("pointerleave", function () { el.style.transform = ""; });
  });

  /* ================= EXTRAS DE GRADUACIÓN ================= */

  // Firmas del diploma
  (C.padrinos || []).forEach(function (p) {
    if (/padrino/i.test(p.rol)) $("fPadrino").textContent = p.nombre;
    if (/tutor/i.test(p.rol)) $("fTutor").textContent = p.nombre;
  });

  // Pergamino: al aparecer, se desenrolla y luego cae el sello
  var perg = $("pergamino");
  new MutationObserver(function () {
    if (!perg.classList.contains("visible") || perg._hecho) return;
    perg._hecho = true;
    setTimeout(function () {
      perg.classList.add("sellado");
      try { navigator.vibrate && navigator.vibrate(50); } catch (e) {}
      var r = perg.querySelector(".sello-cera").getBoundingClientRect();
      confeti(r.left + r.width / 2, r.top + r.height / 2, 40, 6.3, 6);
    }, quieto ? 0 : 2300);
  }).observe(perg, { attributes: true, attributeFilter: ["class"] });

  // Contadores que suben
  var nums = document.querySelector(".numeros");
  new MutationObserver(function () {
    if (!nums.classList.contains("visible") || nums._hecho) return;
    nums._hecho = true;
    nums.querySelectorAll("[data-cuenta]").forEach(function (b, i) {
      var fin = +b.getAttribute("data-cuenta"), t0 = null, dur = quieto ? 1 : 1800 + i * 200;
      function paso(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 4);
        b.textContent = Math.round(fin * e);
        if (k < 1) requestAnimationFrame(paso); else b.classList.add("listo");
      }
      requestAnimationFrame(paso);
    });
  }).observe(nums, { attributes: true, attributeFilter: ["class"] });

  // Lanza tu birrete
  var lanzados = 0;
  try { lanzados = +localStorage.getItem("dcouss-birretes") || 0; } catch (e) {}
  $("lanzados").textContent = lanzados;
  var logros = { 1: "¡Primer birrete al aire! 🎓", 10: "¡10 birretes! Eres el alma de la fiesta 🎉", 25: "¡25! Graduado con honores 🏅", 50: "¡50 birretes! Leyenda D'COUSS 🐆" };
  function lanzarUno() {
    var b = $("btnBirrete").getBoundingClientRect();
    piezas.push({ t: "birrete", x: b.left + b.width / 2, y: b.top + b.height / 2, vx: (Math.random() - .5) * 4, vy: -(Math.random() * 4 + 15),
      rot: 0, vr: (Math.random() - .5) * .4, s: 30, explota: true });
    lanzados++; $("lanzados").textContent = lanzados;
    try { localStorage.setItem("dcouss-birretes", lanzados); } catch (e) {}
    var btn = $("btnBirrete"); btn.classList.remove("pum"); void btn.offsetWidth; btn.classList.add("pum");
    if (logros[lanzados]) { var l = $("logro"); l.textContent = logros[lanzados]; l.classList.remove("on"); void l.offsetWidth; l.classList.add("on"); fuegos(2); }
    try { navigator.vibrate && navigator.vibrate(20); } catch (e) {}
  }
  $("btnBirrete").onclick = lanzarUno;
  var y0 = null;
  $("lanzar").addEventListener("touchstart", function (e) { y0 = e.touches[0].clientY; }, { passive: true });
  $("lanzar").addEventListener("touchend", function (e) { if (y0 !== null && y0 - e.changedTouches[0].clientY > 60) lanzarUno(); y0 = null; }, { passive: true });

  // Barra de progreso con birrete
  var pb = $("progBar"), pc = $("progCap"), pPend = false;
  window.addEventListener("scroll", function () {
    if (pPend) return; pPend = true;
    requestAnimationFrame(function () {
      pPend = false;
      var max = document.documentElement.scrollHeight - innerHeight, k = max > 0 ? Math.min(1, scrollY / max) : 0;
      pb.style.width = k * 100 + "%";
      pc.style.left = "calc(" + k * 100 + "% - " + k * 26 + "px)";
      pc.style.rotate = (k * 720) + "deg";
      if (k > .995 && !pc._fin) { pc._fin = true; fuegos(3); }
      if (k < .9) pc._fin = false;
    });
  }, { passive: true });

  // Crear invitación personalizada
  var base = location.origin + location.pathname;
  function enlaceCrear() { var n = $("crearNombre").value.trim(); return n ? base + "?para=" + encodeURIComponent(n) : ""; }
  $("abrirCrear").onclick = function () { $("crear").hidden = false; setTimeout(function () { $("crearNombre").focus(); }, 50); };
  $("cerrarCrear").onclick = function () { $("crear").hidden = true; };
  $("crear").addEventListener("click", function (e) { if (e.target === this) this.hidden = true; });
  $("crearNombre").addEventListener("input", function () { $("crearLink").textContent = enlaceCrear() || "Escribe un nombre…"; });
  $("crearCopiar").onclick = function () {
    var u = enlaceCrear(); if (!u) return aviso("Escribe primero el nombre del invitado");
    (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { aviso("✅ Enlace copiado"); })
      .catch(function () { aviso("Mantén presionado el enlace para copiarlo"); });
  };
  $("crearWa").onclick = function () {
    var u = enlaceCrear(), n = $("crearNombre").value.trim(); if (!u) return aviso("Escribe primero el nombre del invitado");
    window.open(waLink("", textoInvitacion(n, u)), "_blank");
  };

  // API para extras.js
  window.DC = window.DC || {};
  DC.confeti = confeti; DC.fuegos = fuegos; DC.birretes = lanzarBirretes; DC.aviso = aviso;
  DC.tam = function () { return { W: W, H: H }; }; DC.audio = audio; DC.quieto = quieto; DC.C = C; DC.esc = esc;
})();
