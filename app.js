(function () {
  var C = window.INVITACION || {};
  var $ = function (id) { return document.getElementById(id); };
  var quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- Textos desde config.js ----------
  document.querySelectorAll("[data-f]").forEach(function (el) {
    var v = C[el.getAttribute("data-f")];
    if (v) el.textContent = v;
  });
  $("btnMapa").href = C.mapa || "#";

  // Divide un texto en letras animables
  function letras(el, clase) {
    var i = 0;
    var html = el.innerHTML.split(/(<br>)/).map(function (parte) {
      if (parte === "<br>") return parte;
      return parte.split("").map(function (c) {
        if (c === " ") { i++; return " "; }
        return '<span class="' + clase + '" style="--i:' + (i++) + '">' + c + "</span>";
      }).join("");
    }).join("");
    el.innerHTML = html;
  }
  letras($("intro"), "ch");
  letras($("nombre"), "l");

  // ---------- Fotos (o adornos) ----------
  var fotos = (C.fotos && C.fotos.length) ? C.fotos.slice(0, 2) : [null, null];
  $("polaroids").innerHTML = fotos.map(function (src, i) {
    return '<figure class="polaroid" style="--i:' + i + '">' + (src
      ? '<img src="' + encodeURI(src) + '" alt="Foto de la promoción" loading="lazy">'
      : '<div class="adorno">' + (i ? String(C.anio || "2026").slice(-2) : "DC") + "</div>") + "</figure>";
  }).join("");

  // ---------- Onda del reproductor ----------
  var onda = "";
  for (var k = 0; k < 28; k++) onda += '<span style="animation-delay:' + ((k * 0.13) % 0.9).toFixed(2) + 's;height:' + (20 + (k * 37) % 55) + '%"></span>';
  $("onda").innerHTML = onda;

  // ---------- Música ----------
  var audio = $("audio"), player = document.querySelector(".player"), playIco = $("play").firstChild;
  audio.src = C.musica || "";
  function play() {
    var p = audio.play();
    if (p && p.then) p.then(function () { player.classList.add("playing"); playIco.textContent = "❚❚"; }).catch(function () {});
  }
  function pause() { audio.pause(); player.classList.remove("playing"); playIco.textContent = "▶"; }
  $("play").onclick = function () { audio.paused ? play() : pause(); };
  $("atras").onclick = function () { audio.currentTime = 0; };
  $("silencio").onclick = function () { audio.muted = !audio.muted; this.textContent = audio.muted ? "🔇" : "🔊"; };

  // ---------- Partículas de brillo (fondo) ----------
  var cv = $("polvo"), cx = cv.getContext("2d"), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2), motas = [];
  function medir() {
    W = window.innerWidth; H = window.innerHeight;
    [cv, $("confeti")].forEach(function (c) { c.width = W * dpr; c.height = H * dpr; c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); });
  }
  medir(); window.addEventListener("resize", medir);
  function nuevaMota(y) {
    return { x: Math.random() * W, y: y == null ? Math.random() * H : y, r: Math.random() * 1.8 + .4,
      v: Math.random() * .35 + .1, f: Math.random() * Math.PI * 2, oro: Math.random() < .25 };
  }
  for (var m = 0; m < (W < 600 ? 55 : 90); m++) motas.push(nuevaMota());
  var chispas = [];
  function dibujarPolvo(t) {
    cx.clearRect(0, 0, W, H);
    motas.forEach(function (p) {
      p.y -= p.v; p.x += Math.sin(t / 1500 + p.f) * .25;
      if (p.y < -10) Object.assign(p, nuevaMota(H + 10));
      var a = .35 + .65 * Math.abs(Math.sin(t / 900 + p.f));
      cx.fillStyle = p.oro ? "rgba(243,227,166," + a + ")" : "rgba(232,236,246," + a + ")";
      cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, 7); cx.fill();
      if (p.r > 1.9) { cx.globalAlpha = a * .5; cx.fillRect(p.x - p.r * 3, p.y - .3, p.r * 6, .6); cx.fillRect(p.x - .3, p.y - p.r * 3, .6, p.r * 6); cx.globalAlpha = 1; }
    });
    // chispas al tocar la pantalla
    for (var i = chispas.length - 1; i >= 0; i--) {
      var s = chispas[i]; s.x += s.vx; s.y += s.vy; s.vy += .04; s.vida -= .02;
      if (s.vida <= 0) { chispas.splice(i, 1); continue; }
      cx.fillStyle = "rgba(" + s.c + "," + s.vida + ")";
      estrella(cx, s.x, s.y, s.r * s.vida + .5);
    }
  }
  function estrella(c, x, y, r) {
    c.beginPath(); c.moveTo(x, y - r * 2); c.quadraticCurveTo(x, y, x + r * 2, y); c.quadraticCurveTo(x, y, x, y + r * 2);
    c.quadraticCurveTo(x, y, x - r * 2, y); c.quadraticCurveTo(x, y, x, y - r * 2); c.fill();
  }
  window.addEventListener("pointerdown", function (e) {
    if (quieto) return;
    for (var i = 0; i < 10; i++) {
      var ang = Math.random() * Math.PI * 2, vel = Math.random() * 2.5 + 1;
      chispas.push({ x: e.clientX, y: e.clientY, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel - 1, r: Math.random() * 2 + 1.5, vida: 1,
        c: Math.random() < .5 ? "243,227,166" : "255,255,255" });
    }
  });

  // ---------- Confeti ----------
  var cf = $("confeti").getContext("2d"), piezas = [];
  var colores = ["#e8ecf6", "#c9d1e4", "#d9c27a", "#f3e3a6", "#ffffff", "#8f9bbb", "#33449a"];
  function lanzarConfeti() {
    if (quieto) return;
    for (var i = 0; i < 170; i++) {
      var ang = -Math.PI / 2 + (Math.random() - .5) * 2.2, vel = Math.random() * 11 + 6;
      piezas.push({ x: W / 2, y: H * .55, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, w: Math.random() * 8 + 5, h: Math.random() * 5 + 3,
        rot: Math.random() * 6, vr: (Math.random() - .5) * .3, col: colores[i % colores.length], forma: i % 6 === 0 ? "gorro" : i % 3 === 0 ? "circ" : "rect" });
    }
  }
  function gorrito(c, w) {
    c.beginPath(); c.moveTo(0, -w * .5); c.lineTo(w, 0); c.lineTo(0, w * .5); c.lineTo(-w, 0); c.closePath(); c.fill();
    c.fillRect(-w * .45, 0, w * .9, w * .45);
  }
  function dibujarConfeti() {
    cf.clearRect(0, 0, W, H);
    for (var i = piezas.length - 1; i >= 0; i--) {
      var p = piezas[i];
      p.vy += .22; p.vx *= .985; p.vy *= .985; p.x += p.vx + Math.sin(p.rot) * .6; p.y += p.vy; p.rot += p.vr;
      if (p.y > H + 40) { piezas.splice(i, 1); continue; }
      cf.save(); cf.translate(p.x, p.y); cf.rotate(p.rot); cf.fillStyle = p.col;
      if (p.forma === "gorro") { cf.fillStyle = "#16214d"; gorrito(cf, 9); cf.fillStyle = "#d9c27a"; cf.fillRect(7, 0, 1.5, 7); }
      else if (p.forma === "circ") { cf.beginPath(); cf.arc(0, 0, p.h * .7, 0, 7); cf.fill(); }
      else { cf.scale(1, Math.cos(p.rot * 2)); cf.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); }
      cf.restore();
    }
  }

  function bucle(t) {
    dibujarPolvo(t);
    if (piezas.length) dibujarConfeti();
    requestAnimationFrame(bucle);
  }
  if (!quieto) requestAnimationFrame(bucle); else dibujarPolvo(0);

  // ---------- Abrir el sobre ----------
  var abierto = false, portada = $("portada");
  $("sobre").onclick = function () {
    if (abierto) return; abierto = true;
    play(); // la música necesita el toque del usuario
    if (navigator.vibrate) try { navigator.vibrate(30); } catch (e) {}
    var t = quieto ? 0 : 1;
    portada.classList.add("abriendo");
    setTimeout(function () {
      portada.classList.add("saliendo");
      lanzarConfeti();
      $("invitacion").hidden = false;
      document.body.classList.remove("locked");
    }, 1900 * t);
    setTimeout(function () {
      portada.classList.add("fuera");
      document.body.classList.add("listo");
      observar();
    }, 2300 * t);
    setTimeout(function () { portada.style.display = "none"; }, 3400 * t);
  };
  $("volver").onclick = function (e) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); };

  // ---------- Cuenta regresiva con giro ----------
  var meta = new Date(C.fechaISO).getTime();
  function pad(n) { return String(n).padStart(2, "0"); }
  function poner(id, v) {
    var el = $(id);
    if (el.textContent === v) return;
    el.textContent = v;
    el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip");
  }
  function tick() {
    var r = Math.max(0, meta - Date.now()) / 1000;
    poner("d", String(Math.floor(r / 86400)));
    poner("h", pad(Math.floor(r / 3600) % 24));
    poner("m", pad(Math.floor(r / 60) % 60));
    poner("s", pad(Math.floor(r) % 60));
  }
  tick(); setInterval(tick, 1000);

  // ---------- Confirmación por WhatsApp ----------
  $("rsvp").onsubmit = function (e) {
    e.preventDefault();
    var f = new FormData(this);
    var msg = "🎓 *Confirmación – " + (C.promocion || "Promoción") + "*\n" +
      "Nombre: " + f.get("nombre") + "\n" +
      "Respuesta: " + f.get("asiste") + "\n" +
      "Acompañantes: " + f.get("acomp") +
      (f.get("cancion") ? "\nCanción sugerida: " + f.get("cancion") : "");
    var url = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg);
    var w = window.open(url, "_blank");
    if (!w) location.href = url;
    $("ok").hidden = false;
    var r = this.getBoundingClientRect();
    lanzarMini(r.left + r.width / 2, r.bottom - 40);
  };
  function lanzarMini(x, y) {
    if (quieto) return;
    for (var i = 0; i < 60; i++) {
      var ang = -Math.PI / 2 + (Math.random() - .5) * 2, vel = Math.random() * 7 + 3;
      piezas.push({ x: x, y: y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, w: 7, h: 4, rot: Math.random() * 6,
        vr: (Math.random() - .5) * .3, col: colores[i % colores.length], forma: i % 3 ? "rect" : "circ" });
    }
  }

  // ---------- Aparición al hacer scroll ----------
  function observar() {
    var els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("visible"); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.18, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { io.observe(el); });
  }
})();
