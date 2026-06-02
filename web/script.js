/* ===========================
   RESQ-TEAM — JavaScript
   =========================== */
(function () {
  "use strict";

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Año dinámico en el footer --- */
  var yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --- Menú móvil --- */
  var toggle = $("#navToggle");
  var nav = $("#nav");
  function closeNav() {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    });
    $$("a", nav).forEach(function (l) { l.addEventListener("click", closeNav); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeNav(); });
  }

  /* --- Header con sombra + barra de progreso + back-to-top --- */
  var header = $(".header");
  var progress = $("#scrollProgress");
  var backTop = $("#backToTop");
  var heroBg = $("#heroBg");

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (header) header.classList.toggle("scrolled", y > 10);
    if (progress) progress.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    if (backTop) backTop.classList.toggle("show", y > 500);
    // Parallax sutil del hero
    if (heroBg && !reduceMotion && y < window.innerHeight) {
      heroBg.style.transform = "scale(1.08) translateY(" + (y * 0.18) + "px)";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backTop) backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });

  /* --- Contadores animados --- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion) { el.textContent = prefix + target + suffix; return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* --- Reveal + disparo de contadores vía IntersectionObserver --- */
  var revealTargets = $$(
    ".card, .feature, .partner, .mission__content, .mission__media, .section__head, .contact__info, .contact__form, .accordion__item, .gallery__item"
  );
  revealTargets.forEach(function (el) { el.classList.add("reveal"); });

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          setTimeout(function () { entry.target.classList.add("is-visible"); }, (i % 4) * 80);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealTargets.forEach(function (el) { io.observe(el); });

    var statIO = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { animateCount(entry.target); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    $$(".stat__num").forEach(function (el) { statIO.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add("is-visible"); });
    $$(".stat__num").forEach(animateCount);
  }

  /* --- Resaltado del enlace activo en el menú --- */
  var sections = $$("main section[id]");
  var navLinks = $$(".nav > a[href^='#']");
  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          navLinks.forEach(function (l) {
            l.classList.toggle("active", l.getAttribute("href") === "#" + id);
          });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* --- FAQ acordeón --- */
  $$(".accordion__head").forEach(function (head) {
    head.addEventListener("click", function () {
      var panel = head.nextElementSibling;
      var expanded = head.getAttribute("aria-expanded") === "true";
      // Cerrar los demás
      $$(".accordion__head").forEach(function (h) {
        if (h !== head) { h.setAttribute("aria-expanded", "false"); h.nextElementSibling.style.maxHeight = null; }
      });
      head.setAttribute("aria-expanded", String(!expanded));
      panel.style.maxHeight = expanded ? null : panel.scrollHeight + "px";
    });
  });

  /* --- Pop-up de bienvenida (publicación de Instagram) --- */
  (function () {
    var w = $("#welcome"), fr = $("#welcomeFrame"), btn = $("#welcomeClose");
    if (!w || !fr) return;
    var POST = "https://www.instagram.com/p/DY4sXAqAAoE/embed";

    function open() {
      fr.src = POST;
      w.classList.add("open");
      w.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function close() {
      w.classList.remove("open");
      w.setAttribute("aria-hidden", "true");
      fr.src = "";
      document.body.style.overflow = "";
    }

    // Se muestra una vez por sesión, poco después de cargar la página.
    if (!sessionStorage.getItem("rt_welcome")) {
      setTimeout(function () { open(); sessionStorage.setItem("rt_welcome", "1"); }, 1200);
    }
    if (btn) btn.addEventListener("click", close);
    w.addEventListener("click", function (e) { if (e.target === w) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && w.classList.contains("open")) close();
    });
  })();

  /* --- Carrusel / Reel --- */
  (function () {
    var track = $("#carouselTrack");
    var carousel = $("#carousel");
    if (!track || !carousel) return;
    var slides = $$(".slide", track);
    var dotsWrap = $("#carDots");
    var idx = 0, timer = null;

    slides.forEach(function (_, i) {
      var b = document.createElement("button");
      b.setAttribute("role", "tab");
      b.setAttribute("aria-label", "Diapositiva " + (i + 1));
      b.addEventListener("click", function () { go(i); reset(); });
      dotsWrap.appendChild(b);
    });
    var dots = $$("button", dotsWrap);

    function go(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-idx * 100) + "%)";
      dots.forEach(function (d, j) { d.classList.toggle("active", j === idx); });
    }
    function next() { go(idx + 1); }
    function prev() { go(idx - 1); }
    function start() { if (!reduceMotion) timer = setInterval(next, 5000); }
    function reset() { clearInterval(timer); start(); }

    $("#carNext").addEventListener("click", function () { next(); reset(); });
    $("#carPrev").addEventListener("click", function () { prev(); reset(); });
    carousel.addEventListener("mouseenter", function () { clearInterval(timer); });
    carousel.addEventListener("mouseleave", start);

    // Swipe táctil
    var x0 = null;
    carousel.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); reset(); }
      x0 = null;
    }, { passive: true });

    go(0); start();
  })();

  /* --- Historias de Instagram (reels en visor) --- */
  (function () {
    var stories = $$("#stories .story[data-reel]");
    var viewer = $("#storyViewer");
    var frame = $("#storyFrame");
    if (!stories.length || !viewer || !frame) return;

    var reels = stories.map(function (s) { return s.getAttribute("data-reel"); });
    var idx = 0;

    function open(i) {
      idx = (i + reels.length) % reels.length;
      frame.src = "https://www.instagram.com/reel/" + reels[idx] + "/embed";
      viewer.classList.add("open");
      viewer.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }
    function close() {
      viewer.classList.remove("open");
      viewer.setAttribute("aria-hidden", "true");
      frame.src = ""; // detiene la reproducción
      document.body.style.overflow = "";
    }

    stories.forEach(function (s, i) { s.addEventListener("click", function () { open(i); }); });
    $("#storyClose").addEventListener("click", close);
    $("#storyPrev").addEventListener("click", function () { open(idx - 1); });
    $("#storyNext").addEventListener("click", function () { open(idx + 1); });
    viewer.addEventListener("click", function (e) { if (e.target === viewer) close(); });
    document.addEventListener("keydown", function (e) {
      if (!viewer.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") open(idx - 1);
      if (e.key === "ArrowRight") open(idx + 1);
    });
  })();

  /* --- Galería + Lightbox --- */
  var items = $$(".gallery__item");
  var lightbox = $("#lightbox");
  var lbImg = $("#lightboxImg");
  var lbClose = $("#lightboxClose");
  var lbPrev = $("#lightboxPrev");
  var lbNext = $("#lightboxNext");
  var current = 0;

  function openLightbox(i) {
    current = i;
    lbImg.src = items[i].getAttribute("data-full");
    lbImg.alt = ($("img", items[i]) || {}).alt || "Imagen ampliada";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  function move(dir) { openLightbox((current + dir + items.length) % items.length); }

  items.forEach(function (item, i) { item.addEventListener("click", function () { openLightbox(i); }); });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", function () { move(-1); });
  if (lbNext) lbNext.addEventListener("click", function () { move(1); });
  if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
  });

  /* =====================================================================
     Backend: contador de visitas, comentarios y formulario.
     En producción (Hostinger) usa el API PHP de la carpeta /api.
     Si el API no responde (p. ej. vista previa local sin PHP), cae a
     un modo local con localStorage para poder probar la interfaz.
     ===================================================================== */
  var API = "api"; // carpeta de los scripts PHP, relativa a index.html

  function apiUrl(path) { return API + "/" + path; }

  function timeAgo(dateStr) {
    var d = new Date((dateStr || "").replace(" ", "T"));
    if (isNaN(d)) return "";
    var s = Math.floor((Date.now() - d.getTime()) / 1000);
    if (s < 60) return "hace un momento";
    var m = Math.floor(s / 60); if (m < 60) return "hace " + m + " min";
    var h = Math.floor(m / 60); if (h < 24) return "hace " + h + " h";
    var dd = Math.floor(h / 24); if (dd < 30) return "hace " + dd + " d";
    return d.toLocaleDateString("es-PE");
  }

  /* --- Contador de visitas --- */
  var visitCount = $("#visitCount");
  function setVisits(n) { if (visitCount) visitCount.textContent = Number(n).toLocaleString("es-PE"); }

  (function loadVisits() {
    if (!visitCount) return;
    fetch(apiUrl("visits.php"), { method: "GET" })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { setVisits(d.count); })
      .catch(function () {
        // Fallback local
        var n = parseInt(localStorage.getItem("rt_visits") || "1240", 10);
        if (!sessionStorage.getItem("rt_counted")) { n += 1; sessionStorage.setItem("rt_counted", "1"); }
        localStorage.setItem("rt_visits", n);
        setVisits(n);
      });
  })();

  /* --- Estrellas (input de valoración) --- */
  var starWrap = $("#starInput");
  var ratingField = $("#cRating");
  var currentRating = 0;
  function paintStars(val) {
    if (!starWrap) return;
    $$(".star", starWrap).forEach(function (s) {
      s.classList.toggle("is-on", parseInt(s.getAttribute("data-value"), 10) <= val);
    });
  }
  if (starWrap) {
    $$(".star", starWrap).forEach(function (s) {
      var v = parseInt(s.getAttribute("data-value"), 10);
      s.addEventListener("mouseenter", function () { paintStars(v); });
      s.addEventListener("click", function () {
        currentRating = v; ratingField.value = v; paintStars(v);
      });
    });
    starWrap.addEventListener("mouseleave", function () { paintStars(currentRating); });
  }

  /* --- Comentarios: render --- */
  var listEl = $("#commentsList");
  function starsHtml(r) {
    if (!r) return "";
    var full = "★★★★★".slice(0, r), empty = "☆☆☆☆☆".slice(0, 5 - r);
    return '<span class="comment__stars" aria-label="' + r + ' de 5">' + full + empty + "</span>";
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function renderComments(list) {
    if (!listEl) return;
    if (!list || !list.length) {
      listEl.innerHTML = '<p class="reviews__empty">Aún no hay comentarios. ¡Sé el primero!</p>';
      return;
    }
    listEl.innerHTML = list.map(function (c) {
      var initial = (c.name || "?").trim().charAt(0).toUpperCase();
      return '<article class="comment">' +
        '<div class="comment__top">' +
          '<span class="comment__avatar">' + escapeHtml(initial) + "</span>" +
          '<span class="comment__meta">' +
            '<span class="comment__name">' + escapeHtml(c.name) + "</span>" +
            '<span class="comment__date">' + timeAgo(c.created_at) + "</span>" +
          "</span>" +
          starsHtml(c.rating) +
        "</div>" +
        '<p class="comment__body">' + escapeHtml(c.message) + "</p>" +
      "</article>";
    }).join("");
  }

  // Fallback local para comentarios
  function localComments() { try { return JSON.parse(localStorage.getItem("rt_comments") || "[]"); } catch (e) { return []; } }
  function saveLocalComment(c) { var l = localComments(); l.unshift(c); localStorage.setItem("rt_comments", JSON.stringify(l)); }

  function loadComments() {
    fetch(apiUrl("comments.php"))
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { renderComments(d.comments || []); })
      .catch(function () { renderComments(localComments()); });
  }
  loadComments();

  /* --- Comentarios: publicar --- */
  var reviewForm = $("#reviewForm");
  var reviewNote = $("#reviewNote");
  if (reviewForm) {
    reviewForm.addEventListener("submit", function (e) {
      e.preventDefault();
      reviewNote.className = "form__note";
      var name = reviewForm.name.value.trim();
      var message = reviewForm.message.value.trim();
      if (!name || !message) {
        reviewNote.textContent = "Escribe tu nombre y un comentario.";
        reviewNote.classList.add("err");
        return;
      }
      var payload = {
        name: name, message: message,
        rating: currentRating || null,
        website: reviewForm.website.value // honeypot
      };
      var btn = $("button[type=submit]", reviewForm);
      btn.disabled = true; btn.textContent = "Publicando…";

      fetch(apiUrl("comments.php"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (res) {
          reviewNote.textContent = res.approved === false
            ? "¡Gracias! Tu comentario se publicará tras revisarlo."
            : "¡Gracias por tu comentario!";
          reviewNote.classList.add("ok");
          reviewForm.reset(); currentRating = 0; paintStars(0);
          loadComments();
        })
        .catch(function () {
          // Fallback local
          saveLocalComment({ name: name, message: message, rating: currentRating || null, created_at: new Date().toISOString() });
          reviewNote.textContent = "¡Gracias por tu comentario! (guardado localmente en modo demo)";
          reviewNote.classList.add("ok");
          reviewForm.reset(); currentRating = 0; paintStars(0);
          renderComments(localComments());
        })
        .then(function () { btn.disabled = false; btn.textContent = "Publicar comentario"; });
    });
  }

  /* --- Formulario de contacto (envío real al API + fallback mailto) --- */
  var form = $("#contactForm");
  var note = $("#formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      note.className = "form__note";
      var nombre = form.nombre.value.trim();
      var email = form.email.value.trim();
      var mensaje = form.mensaje.value.trim();
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!nombre || !mensaje || !emailOk) {
        note.textContent = "Revisa los campos obligatorios e introduce un email válido.";
        note.classList.add("err");
        return;
      }
      var payload = {
        nombre: nombre, email: email,
        telefono: form.telefono.value.trim(), mensaje: mensaje,
        website: form.website.value // honeypot
      };
      var btn = $("button[type=submit]", form);
      btn.disabled = true; btn.textContent = "Enviando…";

      fetch(apiUrl("contact.php"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function () {
          note.textContent = "¡Solicitud enviada! Te contactaremos lo antes posible.";
          note.classList.add("ok");
          form.reset();
        })
        .catch(function () {
          // Fallback: abrir el cliente de correo
          var asunto = encodeURIComponent("Solicitud de servicio - " + nombre);
          var cuerpo = encodeURIComponent(
            "Nombre: " + nombre + "\nEmail: " + email +
            "\nTeléfono: " + form.telefono.value.trim() + "\n\nMensaje:\n" + mensaje
          );
          window.location.href = "mailto:info@resq-team.com?subject=" + asunto + "&body=" + cuerpo;
          note.textContent = "Abrimos tu correo para completar el envío.";
          note.classList.add("ok");
          form.reset();
        })
        .then(function () { btn.disabled = false; btn.textContent = "Enviar solicitud"; });
    });
  }
})();
