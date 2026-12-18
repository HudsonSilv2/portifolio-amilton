(function () {
  "use strict";

  var P = window.PORTFOLIO;
  if (!P) return;

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* ---------- Capas geométricas (usadas quando não há imagem) ---------- */
  function coverSvg(c) {
    var p = c.palette || ["#DCE5F7", "#243F8B", "#F49F1F", "#14234F"];
    var bg = p[0], a = p[1], b = p[2], d = p[3], s = "";
    switch (c.pattern) {
      case "arch":
        s = '<path d="M60 470V230a140 140 0 0 1 280 0V470z" fill="' + a + '"/>' +
            '<circle cx="200" cy="215" r="62" fill="' + b + '"/>' +
            '<rect y="440" width="400" height="60" fill="' + d + '"/>';
        break;
      case "circles":
        s = '<g style="mix-blend-mode:multiply">' +
            '<circle cx="150" cy="190" r="115" fill="' + a + '"/>' +
            '<circle cx="255" cy="190" r="115" fill="' + b + '"/>' +
            '<circle cx="200" cy="300" r="115" fill="' + d + '"/></g>';
        break;
      case "stripes":
        s = '<g transform="rotate(-18 200 250)">';
        for (var k = 0; k < 7; k++) {
          s += '<rect x="-120" y="' + (20 + k * 70) + '" width="640" height="38" fill="' + [a, b, d][k % 3] + '"/>';
        }
        s += '</g><circle cx="290" cy="380" r="72" fill="' + bg + '" stroke="' + b + '" stroke-width="10"/>';
        break;
      default: {
        var seed = c.seed || 0, cols = [a, b, d];
        for (var i = 0; i < 4; i++) {
          for (var j = 0; j < 5; j++) {
            var x = i * 100, y = j * 100, t = (i * 3 + j * 5 + seed) % 4, f = cols[(i + j + seed) % 3];
            if (t === 0) s += '<rect x="' + x + '" y="' + y + '" width="100" height="100" fill="' + f + '"/>';
            else if (t === 1) s += '<circle cx="' + (x + 50) + '" cy="' + (y + 50) + '" r="48" fill="' + f + '"/>';
            else if (t === 2) s += '<path d="M' + x + ' ' + y + 'h100a100 100 0 0 1-100 100z" fill="' + f + '"/>';
            else s += '<path d="M' + x + ' ' + (y + 100) + 'a50 50 0 0 1 100 0z" fill="' + f + '"/>';
          }
        }
      }
    }
    return '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">' +
           '<rect width="400" height="500" fill="' + bg + '"/>' + s + '</svg>';
  }

  function cover(p, alt) {
    if (p.image) return '<img src="' + esc(p.image) + '" alt="' + esc(alt || "") + '" loading="lazy">';
    return coverSvg(p.cover || {});
  }

  /* ---------- Textos fixos ---------- */
  document.title = P.name + " | " + P.role;
  var meta = $('meta[name="description"]');
  if (meta) meta.setAttribute("content", P.intro);

  $("#brand").textContent = P.name;
  $("#intro").textContent = P.intro;
  $("#role").textContent = P.role;
  $("#city").textContent = P.city;
  $("#availability").textContent = P.availability;
  $("#count").textContent = P.projects.length + " projetos";
  $("#foot-copy").textContent = "© " + new Date().getFullYear() + " " + P.name;

  /* ---------- Nome do hero ---------- */
  var h1 = $("#nome");
  h1.setAttribute("aria-label", P.name);
  h1.innerHTML = P.name.split(/\s+/).map(function (w, i) {
    return '<span class="name-line" aria-hidden="true"><span class="name-word" style="--i:' + i + '">' + esc(w) + "</span></span>";
  }).join("");

  function fitName() {
    var words = h1.querySelectorAll(".name-word");
    h1.style.setProperty("--name-size", "100px");
    var widest = 0;
    words.forEach(function (w) { widest = Math.max(widest, w.offsetWidth); });
    if (!widest) return;
    var size = Math.min(100 * h1.clientWidth / widest, window.innerWidth * 0.32, 340);
    h1.style.setProperty("--name-size", Math.floor(size) + "px");
  }

  var raf;
  window.addEventListener("resize", function () {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(fitName);
  });

  var ready = function () {
    fitName();
    requestAnimationFrame(function () { document.documentElement.classList.add("ready"); });
  };
  if (document.fonts && document.fonts.ready) {
    var done = false;
    var go = function () { if (!done) { done = true; ready(); } };
    document.fonts.ready.then(go);
    setTimeout(go, 1500);
  } else {
    ready();
  }

  /* ---------- Trabalhos (cards pastel alternando azul, laranja e cinza) ---------- */
  var list = $("#index");
  var tones = ["blue", "orange", "gray"];
  var arrow = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 11.5l7-7M5.5 4.5h6v6"/></svg>';
  list.innerHTML = P.projects.map(function (p, i) {
    return '<li><button class="card card--' + tones[i % 3] + '" type="button" data-i="' + i + '" aria-haspopup="dialog">' +
      '<span class="card-cover">' + cover(p, "") + '<span class="card-arrow">' + arrow + "</span></span>" +
      '<span class="card-title">' + esc(p.title) + "</span>" +
      '<span class="card-meta"><span class="card-kind">' + esc(p.kind) + '</span><span class="card-year">' + esc(p.year) + "</span></span>" +
      "</button></li>";
  }).join("");

  /* ---------- Estudo de caso ---------- */
  var dlg = $("#case");

  function openCase(i) {
    var p = P.projects[i];
    var rows = [["Cliente", p.client], ["Papel", p.role], ["Ano", p.year], ["Ferramentas", p.tools]]
      .filter(function (r) { return r[1]; })
      .map(function (r) { return "<dt>" + r[0] + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
    dlg.innerHTML =
      '<div class="case-grid">' +
      '<div class="case-cover">' + cover(p, p.title) + "</div>" +
      '<div class="case-body"><button class="close" type="button" data-close>Fechar</button>' +
      '<h2 id="case-title">' + esc(p.title) + "</h2>" +
      '<p class="case-lead">' + esc(p.summary) + "</p>" +
      '<dl class="case-meta">' + rows + "</dl>" +
      '<div class="case-text">' + (p.text || []).map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("") + "</div>" +
      "</div></div>";
    dlg.scrollTop = 0;
    dlg.showModal();
  }

  list.addEventListener("click", function (e) {
    var card = e.target.closest(".card");
    if (card) openCase(card.dataset.i);
  });
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg || e.target.closest("[data-close]")) dlg.close();
  });

  /* ---------- Sobre ---------- */
  $("#statement").textContent = P.about.statement;
  $("#about-text").innerHTML = P.about.paragraphs.map(function (t) { return "<p>" + esc(t) + "</p>"; }).join("");
  $("#services").innerHTML = P.about.services.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
  $("#tools").textContent = "Ferramentas: " + P.about.tools;

  /* ---------- Contato ---------- */
  var mail = $("#mail");
  mail.href = "mailto:" + P.contact.email;
  mail.textContent = P.contact.email;
  $("#mail-cta").href = "mailto:" + P.contact.email;
  $("#social").innerHTML = P.contact.links.map(function (l) {
    return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + "</a></li>";
  }).join("");

  /* ---------- Item ativo da navegação ---------- */
  var links = document.querySelectorAll(".bar-nav a");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.setAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id ? "true" : "false");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    ["trabalhos", "sobre", "contato"].forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  var toast = $("#toast"), timer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("on"); }, 2200);
  }
  $("#copy").addEventListener("click", function () {
    var text = P.contact.email;
    var ok = function () { say("E-mail copiado"); };
    var fail = function () { say("Não foi possível copiar. Selecione o e-mail acima."); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(ok, fail);
    else fail();
  });
})();
