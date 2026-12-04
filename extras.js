/* Animaciones extra de graduación — Promoción D'COUSS */
(function () {
  "use strict";
  var DC = window.DC || {}, C = DC.C || window.INVITACION || {};
  var $ = function (id) { return document.getElementById(id); };
  var esc = DC.esc || function (s) { return String(s); };
  var quieto = !!DC.quieto;
  var vibrar = function (p) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  /* ---------- Audio: rugido sintetizado + analizador para las luces ---------- */
  var ctx = null, analizador = null, datos = null;
  function iniciarAudio() {
    if (ctx) return;
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      // Solo se conecta la música al analizador cuando la página está publicada (mismo origen)
      if (/^https?:$/.test(location.protocol) && DC.audio) {
        var src = ctx.createMediaElementSource(DC.audio);
        analizador = ctx.createAnalyser(); analizador.fftSize = 256;
        src.connect(analizador); analizador.connect(ctx.destination);
        datos = new Uint8Array(analizador.frequencyBinCount);
      }
    } catch (e) { analizador = null; }
  }
  ["sobre", "toca"].forEach(function (id) { var b = $(id); if (b) b.addEventListener("click", iniciarAudio, true); });
  document.addEventListener("click", function () { if (ctx && ctx.state === "suspended") ctx.resume(); });

  DC.rugir = function () {
    if (!ctx) return;
    try {
      var t = ctx.currentTime, dur = 1.3;
      // ruido grave filtrado (garganta)
      var buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      var ruido = ctx.createBufferSource(); ruido.buffer = buf;
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.Q.value = 6;
      lp.frequency.setValueAtTime(300, t); lp.frequency.linearRampToValueAtTime(900, t + .25); lp.frequency.exponentialRampToValueAtTime(120, t + dur);
      // vibración del rugido
      var osc = ctx.createOscillator(); osc.type = "sawtooth";
      osc.frequency.setValueAtTime(70, t); osc.frequency.linearRampToValueAtTime(110, t + .3); osc.frequency.exponentialRampToValueAtTime(45, t + dur);
      var trem = ctx.createOscillator(); trem.frequency.value = 28;
      var tremG = ctx.createGain(); tremG.gain.value = .5; trem.connect(tremG);
      var g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.55, t + .12); g.gain.exponentialRampToValueAtTime(.001, t + dur);
      tremG.connect(g.gain);
      var og = ctx.createGain(); og.gain.value = .35;
      ruido.connect(lp); lp.connect(g); osc.connect(og); og.connect(lp);
      g.connect(ctx.destination);
      // baja un poco la música mientras ruge
      if (DC.audio) { var v0 = DC.audio.volume; DC.audio.volume = .35; setTimeout(function () { DC.audio.volume = v0; }, 1400); }
      ruido.start(t); osc.start(t); trem.start(t); ruido.stop(t + dur); osc.stop(t + dur); trem.stop(t + dur);
    } catch (e) {}
  };

  /* ---------- Luces de fiesta al ritmo de la música ---------- */
  var luces = $("luces"), focos = luces ? luces.children : [];
  function bucleLuces(t) {
    requestAnimationFrame(bucleLuces);
    if (!luces) return;
    var sonando = DC.audio && !DC.audio.paused && document.body.classList.contains("listo");
    luces.classList.toggle("on", !!sonando);
    if (!sonando) return;
    var graves = .5, medios = .5;
    if (analizador) {
      analizador.getByteFrequencyData(datos);
      var a = 0, b = 0; for (var i = 1; i < 8; i++) a += datos[i]; for (i = 12; i < 40; i++) b += datos[i];
      graves = a / (7 * 255); medios = b / (28 * 255);
    } else {
      // sin analizador: pulso a ~100 bpm
      var fase = (t / 600) % 1; graves = Math.pow(1 - fase, 3) * .8 + .1; medios = .4 + .3 * Math.sin(t / 900);
    }
    var gk = Math.pow(graves, 1.6);
    for (var k = 0; k < focos.length; k++) {
      var nivel = k % 2 ? medios : gk;
      focos[k].style.opacity = (.12 + nivel * .6).toFixed(3);
      focos[k].style.scale = (.85 + nivel * .5).toFixed(3);
    }
    document.documentElement.style.setProperty("--ritmo", gk.toFixed(3));
  }
  if (!quieto) requestAnimationFrame(bucleLuces);

  /* ---------- Huellas de puma al bajar ---------- */
  var capaH = $("huellas"), ultimaY = window.scrollY, recorrido = 0, lado = 0;
  var huellaSVG = '<svg viewBox="0 0 40 40"><ellipse cx="20" cy="27" rx="10" ry="8.5"/><ellipse cx="8" cy="15" rx="4" ry="5.2" transform="rotate(-20 8 15)"/><ellipse cx="16" cy="9" rx="4" ry="5.4" transform="rotate(-6 16 9)"/><ellipse cx="25" cy="9" rx="4" ry="5.4" transform="rotate(6 25 9)"/><ellipse cx="33" cy="15" rx="4" ry="5.2" transform="rotate(20 33 15)"/></svg>';
  window.addEventListener("scroll", function () {
    if (quieto || !capaH || !document.body.classList.contains("listo")) return;
    var y = window.scrollY, dy = y - ultimaY; ultimaY = y;
    recorrido += Math.abs(dy);
    if (recorrido < 110) return;
    recorrido = 0; lado ^= 1;
    var h = document.createElement("span");
    h.className = "huella";
    var bajando = dy > 0, borde = window.innerWidth > 700 ? 40 : 10;
    h.style.left = (borde + (lado ? 26 : 0)) + "px";
    h.style.top = (bajando ? window.innerHeight * .62 : window.innerHeight * .3) + "px";
    h.style.rotate = (bajando ? 180 : 0) + (lado ? 12 : -12) + "deg";
    h.innerHTML = huellaSVG;
    capaH.appendChild(h);
    setTimeout(function () { h.remove(); }, 2600);
  }, { passive: true });

  /* ---------- Zarpazo en los títulos ---------- */
  document.querySelectorAll(".titulo").forEach(function (t) {
    var z = document.createElement("span"); z.className = "zarpa"; z.setAttribute("aria-hidden", "true");
    z.innerHTML = "<i></i><i></i><i></i>"; t.appendChild(z);
  });

  /* ---------- Nuestro camino 1° a 5° ---------- */
  var lc = $("listaCamino");
  if (lc && C.camino && C.camino.length) {
    lc.innerHTML = C.camino.map(function (c, i) {
      return '<li class="hito" style="transition-delay:' + (i * .06) + 's"><time>' + esc(c.anio) + '</time><h3>' + esc(c.grado) + "</h3><p>" + esc(c.texto) + "</p></li>";
    }).join("");
    var ioC = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); ioC.unobserve(e.target); } });
    }, { threshold: .3 });
    lc.querySelectorAll(".hito").forEach(function (h) { ioC.observe(h); });
    window.addEventListener("scroll", function () {
      var r = lc.getBoundingClientRect(), p = (innerHeight * .7 - r.top) / r.height;
      lc.style.setProperty("--prog", Math.max(0, Math.min(1, p)) * 100 + "%");
    }, { passive: true });
  } else if ($("camino")) $("camino").hidden = true;

  /* ---------- La borla cambia de lado ---------- */
  var escena = $("borlaEscena");
  function moverBorla() {
    escena.classList.remove("graduado"); void escena.offsetWidth; escena.classList.add("graduado");
    setTimeout(function () {
      $("borlaTxt").textContent = "¡Oficialmente graduados! 🎓";
      var r = escena.querySelector("svg").getBoundingClientRect();
      if (DC.confeti) DC.confeti(r.left + r.width * .3, r.top + r.height * .6, 50, 3, 8);
      vibrar(30);
    }, quieto ? 0 : 900);
  }
  if (escena) {
    var ioB = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { ioB.disconnect(); setTimeout(moverBorla, 500); }
    }, { threshold: .6 });
    ioB.observe(escena);
    $("moverBorla").onclick = moverBorla;
  }

  /* ---------- Bola de disco ---------- */
  var fin = $("final");
  if (fin) {
    var ioD = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { fin.classList.add("disco-on"); ioD.disconnect(); }
    }, { threshold: .35 });
    ioD.observe(fin);
  }

  /* ---------- Brindis + diploma volando al confirmar ---------- */
  document.addEventListener("dc:confirmado", function (e) {
    if (!e.detail || !e.detail.si) return;
    var b = $("brindis");
    b.hidden = false; b.classList.remove("go"); void b.offsetWidth; b.classList.add("go");
    setTimeout(function () {
      var s = DC.tam ? DC.tam() : { W: innerWidth, H: innerHeight };
      if (DC.confeti) DC.confeti(s.W / 2, s.H * .42, 60, 6.3, 7);
      vibrar([20, 30, 20]);
    }, quieto ? 0 : 700);
    setTimeout(function () { b.hidden = true; b.classList.remove("go"); }, quieto ? 1200 : 3200);
  });

  /* ---------- Foto con marco D'COUSS ---------- */
  var cv = $("marcoCanvas");
  if (cv) {
    var cx = cv.getContext("2d"), logo = new Image(), foto = null;
    logo.src = C.logo || "assets/logo-oro.png";
    function redondo(x, y, w, h, r) { cx.beginPath(); cx.moveTo(x + r, y); cx.arcTo(x + w, y, x + w, y + h, r); cx.arcTo(x + w, y + h, x, y + h, r); cx.arcTo(x, y + h, x, y, r); cx.arcTo(x, y, x + w, y, r); cx.closePath(); }
    function oro(y0, y1) { var g = cx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "#fff3c4"); g.addColorStop(.5, "#e6c260"); g.addColorStop(1, "#b8862b"); return g; }
    function dibujarMarco() {
      var W = 1080, H = 1350;
      var fondo = cx.createRadialGradient(W / 2, H * .3, 50, W / 2, H * .5, 900);
      fondo.addColorStop(0, "#1a2559"); fondo.addColorStop(1, "#070b1f");
      cx.fillStyle = fondo; cx.fillRect(0, 0, W, H);
      // destellos
      cx.fillStyle = "#fff3c4";
      for (var i = 0; i < 60; i++) { var x = (i * 173) % W, y = (i * 311) % H; cx.globalAlpha = .15 + (i % 5) * .1; cx.beginPath(); cx.arc(x, y, 1 + i % 3, 0, 7); cx.fill(); }
      cx.globalAlpha = 1;
      // zona de la foto
      var fx = 60, fy = 60, fw = W - 120, fh = 930;
      cx.save(); redondo(fx, fy, fw, fh, 28); cx.clip();
      if (foto) {
        var k = Math.max(fw / foto.width, fh / foto.height), w = foto.width * k, h = foto.height * k;
        cx.drawImage(foto, fx + (fw - w) / 2, fy + (fh - h) / 2, w, h);
        var som = cx.createLinearGradient(0, fy + fh - 260, 0, fy + fh); som.addColorStop(0, "rgba(7,11,31,0)"); som.addColorStop(1, "rgba(7,11,31,.85)");
        cx.fillStyle = som; cx.fillRect(fx, fy, fw, fh);
      } else {
        cx.fillStyle = "#0f1738"; cx.fillRect(fx, fy, fw, fh);
        cx.fillStyle = "#e8ecf6"; cx.globalAlpha = .55; cx.textAlign = "center";
        cx.font = "600 44px Montserrat, sans-serif"; cx.fillText("Tu foto aquí 📷", W / 2, fy + fh / 2 - 60);
        cx.globalAlpha = 1;
      }
      cx.restore();
      cx.lineWidth = 10; cx.strokeStyle = oro(fy, fy + fh); redondo(fx, fy, fw, fh, 28); cx.stroke();
      cx.lineWidth = 2; cx.strokeStyle = "rgba(230,194,96,.5)"; redondo(fx - 18, fy - 18, fw + 36, fh + 36, 40); cx.stroke();
      // logo
      if (logo.complete && logo.naturalWidth) { var lh = 330, lw = lh * logo.naturalWidth / logo.naturalHeight; cx.drawImage(logo, W / 2 - lw / 2, fy + fh - 220, lw, lh); }
      // textos
      cx.textAlign = "center"; cx.fillStyle = "#e8ecf6";
      cx.font = '700 64px "Dancing Script", cursive'; cx.fillText(C.evento || "Fiesta de Promoción", W / 2, 1218);
      cx.fillStyle = oro(1230, 1300); cx.font = '900 54px "Playfair Display", serif'; cx.fillText("D'COUSS 2026", W / 2, 1290);
      cx.fillStyle = "rgba(232,236,246,.75)"; cx.font = "500 26px Montserrat, sans-serif"; cx.fillText("“" + (C.frase || "") + "”", W / 2, 1330);
    }
    var fuentes = document.fonts && document.fonts.load ? Promise.all([
      document.fonts.load('700 64px "Dancing Script"'), document.fonts.load('900 54px "Playfair Display"'), document.fonts.load("500 26px Montserrat")
    ]).catch(function () {}) : Promise.resolve();
    logo.onload = function () { fuentes.then(dibujarMarco); };
    fuentes.then(dibujarMarco);

    $("marcoFile").addEventListener("change", function () {
      var f = this.files && this.files[0]; if (!f) return;
      var img = new Image();
      img.onload = function () { foto = img; dibujarMarco(); $("marcoBajar").disabled = false; $("marcoCompartir").disabled = false;
        if (DC.aviso) DC.aviso("✨ ¡Tu foto D'COUSS está lista!"); };
      img.src = URL.createObjectURL(f);
    });
    function blob(cb) { cv.toBlob(cb, "image/jpeg", .9); }
    $("marcoBajar").onclick = function () {
      blob(function (b) {
        var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "mi-foto-dcouss-2026.jpg";
        document.body.appendChild(a); a.click(); a.remove();
      });
    };
    $("marcoCompartir").onclick = function () {
      blob(function (b) {
        var file = new File([b], "mi-foto-dcouss-2026.jpg", { type: "image/jpeg" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          navigator.share({ files: [file], title: "Promoción D'COUSS 2026", text: "🎓 ¡Promoción D'COUSS 2026!" }).catch(function () {});
        } else {
          $("marcoBajar").click();
          if (DC.aviso) DC.aviso("Se descargó tu foto: compártela desde tu galería");
        }
      });
    };
  }
})();
