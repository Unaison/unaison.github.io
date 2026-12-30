(function () {
  var cfg = window.SITE_CONFIG || {};
  var lang = document.documentElement.lang === "eu" ? "eu" : "es";

  // Textos que genera el script, en cada idioma
  var T = {
    es: {
      wa: cfg.whatsappMessage,
      sending: "Enviando…",
      sendWa: "Enviar por WhatsApp",
      waOpened: "Se ha abierto WhatsApp con tu mensaje. Solo falta que pulses enviar.",
      waRetry: "Abrir WhatsApp de nuevo",
      menu: ["Abrir menú", "Cerrar menú"],
      hint: "Puedes marcar hasta tres días.",
      max: "Ya has marcado tres días. Quita uno para elegir otro.",
      chosen: "Has elegido: ",
      parts: { "mañana": " por la mañana", "tarde": " por la tarde" },
      needPlace: "Elige Errenteria, Vitoria-Gasteiz u online.",
      needDay: "Marca al menos un día en el calendario.",
      needName: "Escribe tu nombre.",
      bookMsg: ["Hola Ailen, me gustaría pedir cita.", "Nombre", "Consulta", "Terapia", "Días", "Horario"],
      askMsg: ["Hola Ailen, te escribo desde la web.", "Nombre", "Consulta preferida"],
      months: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
      days: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
      date: function (d) { return T.days[d.getDay()] + " " + d.getDate() + " de " + T.months[d.getMonth()]; },
      ok: "¡Gracias! He recibido tu mensaje y te responderé pronto.",
      error: "No se ha podido enviar. Inténtalo de nuevo o escríbeme por WhatsApp.",
      subject: "Nueva consulta desde la web: "
    },
    eu: {
      wa: cfg.whatsappMessageEu || cfg.whatsappMessage,
      sending: "Bidaltzen…",
      sendWa: "Bidali WhatsAppez",
      waOpened: "WhatsApp ireki da zure mezuarekin. Bidali sakatzea besterik ez da falta.",
      waRetry: "Ireki WhatsApp berriro",
      menu: ["Menua ireki", "Menua itxi"],
      hint: "Gehienez hiru egun marka ditzakezu.",
      max: "Hiru egun markatu dituzu. Kendu bat beste bat aukeratzeko.",
      chosen: "Aukeratutakoak: ",
      parts: { "mañana": " goizez", "tarde": " arratsaldez" },
      needPlace: "Aukeratu Errenteria, Vitoria-Gasteiz edo online.",
      needDay: "Markatu gutxienez egun bat egutegian.",
      needName: "Idatzi zure izena.",
      bookMsg: ["Kaixo Ailen, hitzordua eskatu nahiko nuke.", "Izena", "Kontsulta", "Terapia", "Egunak", "Ordutegia"],
      askMsg: ["Kaixo Ailen, webgunetik idazten dizut.", "Izena", "Kontsulta hobetsia"],
      months: ["urtarrila", "otsaila", "martxoa", "apirila", "maiatza", "ekaina", "uztaila", "abuztua", "iraila", "urria", "azaroa", "abendua"],
      days: ["igandea", "astelehena", "asteartea", "asteazkena", "osteguna", "ostirala", "larunbata"],
      // «hamaika» ya acaba en -a: 11 y 31 se escriben sin ella
      date: function (d) {
        var n = d.getDate();
        return T.months[d.getMonth()] + "ren " + n + (n % 20 === 11 ? "" : "a") + " (" + T.days[d.getDay()] + ")";
      },
      ok: "Eskerrik asko! Zure mezua jaso dut eta laster erantzungo dizut.",
      error: "Ezin izan da bidali. Saiatu berriro edo idatzi iezadazu WhatsAppez.",
      subject: "Nueva consulta desde la web (euskera): "
    }
  }[lang];

  // Intro: la lancha cruza de izquierda a derecha y el nombre aparece en su estela.
  // Se anima un solo grupo (lancha + cortina azul) y solo con transform, que va por la
  // tarjeta gráfica: fluido aunque la página siga cargando. Debe llegar antes de que el
  // logo se desvanezca (CSS: --intro menos 300 ms).
  (function () {
    var intro = document.querySelector(".intro");
    if (!intro || document.documentElement.classList.contains("no-intro")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var boat = intro.querySelector(".intro-boat");
    if (!boat.animate) { boat.style.transform = "none"; return; }

    var started = false;
    function run() {
      if (started) return;
      started = true;
      // Posición final de la lancha, sin el desplazamiento inicial
      boat.style.transform = "none";
      var b = boat.getBoundingClientRect();
      boat.style.transform = "";

      var travel = b.right + 60;                // hasta quedar fuera por la izquierda
      var now = performance.now();
      var delay = Math.max(0, 200 - now);       // arranca hacia los 200 ms de cargar
      var duration = Math.min(1500, Math.max(700, 1850 - now - delay));

      boat.animate(
        [{ transform: "translate3d(" + -travel + "px, 0, 0)" }, { transform: "translate3d(0, 0, 0)" }],
        { duration: duration, delay: delay, easing: "cubic-bezier(.3, 0, .15, 1)", fill: "both" }
      );
    }
    // Esperar a la fuente del logo (para medir bien el nombre), como mucho 300 ms
    var font = document.fonts && document.fonts.load ? document.fonts.load("1em Gloock") : null;
    if (font) font.then(run, run);
    setTimeout(run, 300);
  })();

  // Año en el pie
  document.getElementById("year").textContent = new Date().getFullYear();

  // Menú móvil
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", T.menu[open ? 1 : 0]);
  }
  toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("open")); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });

  if ("IntersectionObserver" in window) {
    // Menú: subraya la sección que se está leyendo
    var links = {};
    nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (!a) return;
        if (en.isIntersecting) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }, { rootMargin: "-45% 0px -55% 0px" });
    document.querySelectorAll("main > section").forEach(function (s) { navIo.observe(s); });

    // Botón flotante: se retira donde ya hay un botón de WhatsApp a la vista (y taparía los campos)
    var float = document.querySelector(".wa-float");
    var busy = [];
    var floatIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        busy = busy.filter(function (el) { return el !== en.target; });
        if (en.isIntersecting) busy.push(en.target);
      });
      float.classList.toggle("is-away", busy.length > 0);
    });
    document.querySelectorAll(".hero-cta, .cal-embed, #contacto, .site-footer").forEach(function (el) { floatIo.observe(el); });
  }

  // Aparición suave de los bloques al hacer scroll (una sola vez).
  // Cada entrada es un bloque suelto o un grupo cuyos hijos llegan escalonados.
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var singles = "main .section h2, .statement, .block-head .lead, .cal-embed, .faq-head p, .contact-head .lead, .form";
    var groups = [".about-cols", ".topics", ".places", ".faq"];
    var items = [];

    document.querySelectorAll(singles).forEach(function (el) { items.push(el); });
    groups.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (group) {
        Array.prototype.forEach.call(group.children, function (child, i) {
          child.style.setProperty("--reveal-delay", Math.min(i * 70, 420) + "ms");
          items.push(child);
        });
      });
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0 });

    items.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  // Mapas de Google: pesan mucho, así que se cargan solo al acercarse a «Consultas»
  // (el loading="lazy" del navegador los pide demasiado pronto, casi al entrar).
  var maps = document.querySelectorAll(".map iframe[data-src]");
  function loadMap(f) { if (!f.src) f.src = f.getAttribute("data-src"); }
  if ("IntersectionObserver" in window) {
    var mapIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        loadMap(en.target);
        mapIo.unobserve(en.target);
      });
    }, { rootMargin: "600px 0px" });
    maps.forEach(function (f) { mapIo.observe(f); });
  } else {
    maps.forEach(loadMap);
  }

  // Enlaces de WhatsApp
  function waLink(text) { return "https://wa.me/" + (cfg.whatsapp || "") + "?text=" + encodeURIComponent(text || ""); }
  // Abre WhatsApp con el texto y deja un enlace por si el navegador bloquea la ventana
  function openWa(text, status) {
    var url = waLink(text);
    window.open(url, "_blank", "noopener");
    status.className = "form-status ok";
    status.textContent = T.waOpened + " ";
    var a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener"; a.className = "link";
    a.textContent = T.waRetry;
    status.appendChild(a);
  }
  var waUrl = waLink(T.wa);
  document.querySelectorAll(".js-whatsapp").forEach(function (a) {
    a.href = waUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Calendario de reservas (Cal.com)
  if (cfg.calLink) {
    (function (C, A, L) { var p = function (a, ar) { a.q.push(ar); }; var d = C.document; C.Cal = C.Cal || function () { var cal = C.Cal; var ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { var api = function () { p(api, arguments); }; var namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
    var box = document.getElementById("cal-embed");
    box.innerHTML = "";
    box.classList.add("loaded");
    document.querySelector(".cal-alt").hidden = false;
    var lead = document.querySelector(".block-head [data-cal]");
    lead.textContent = lead.getAttribute("data-cal");
    Cal("init", { origin: "https://cal.com" });
    Cal("inline", { elementOrSelector: "#cal-embed", calLink: cfg.calLink, layout: "month_view" });
    Cal("ui", { theme: "light", styles: { branding: { brandColor: "#000628" } }, hideEventTypeDetails: false, layout: "month_view" });
  }

  // Sin Cal.com: solicitud de cita propia, que se envía por WhatsApp
  if (!cfg.calLink) (function () {
    var form = document.getElementById("booking");
    var grid = form.querySelector(".cal-days");
    var title = form.querySelector(".cal-month");
    var hint = form.querySelector(".cal-hint");
    var status = form.querySelector(".form-status");
    var prev = form.querySelector(".cal-prev");
    var next = form.querySelector(".cal-next");
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var MONTHS = 3;       // meses que se pueden consultar
    var offset = 0;
    var picked = [];      // fechas elegidas, en milisegundos

    function place() { var r = form.querySelector("[name=consulta]:checked"); return r ? r.value : ""; }
    function works(d) {
      var iso = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(function (n) { return (n < 10 ? "0" : "") + n; }).join("-");
      var closed = cfg.diasCerrados || [];
      if (closed.indexOf(iso) > -1 || closed.indexOf(iso.slice(5)) > -1) return false;
      var all = cfg.diasCita || {};
      var time = form.querySelector("[name=horario]:checked").getAttribute("data-parte");
      return (place() ? [place()] : Object.keys(all)).some(function (k) {
        var part = (all[k] || {})[d.getDay()];
        return part && (part === "todo" || time === "todo" || part === time);
      });
    }
    // Si ese día solo hay media jornada, se dice junto a la fecha
    function names() {
      return picked.map(function (t) {
        var d = new Date(t), part = ((cfg.diasCita || {})[place()] || {})[d.getDay()];
        return T.date(d) + (T.parts[part] || "");
      }).join(", ");
    }
    function showHint(text) { hint.textContent = text || (picked.length ? T.chosen + names() + "." : T.hint); }

    function draw() {
      var first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
      var count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      title.textContent = T.months[first.getMonth()] + " " + first.getFullYear();
      prev.disabled = offset === 0;
      next.disabled = offset === MONTHS - 1;
      grid.textContent = "";
      for (var n = 1; n <= count; n++) {
        var d = new Date(first.getFullYear(), first.getMonth(), n);
        var b = document.createElement("button");
        b.type = "button";
        b.textContent = n;
        b.value = d.getTime();
        b.disabled = d <= today || !works(d);
        b.setAttribute("aria-label", T.date(d));
        b.setAttribute("aria-pressed", picked.indexOf(d.getTime()) > -1);
        if (n === 1) b.style.gridColumnStart = (d.getDay() + 6) % 7 + 1;
        grid.appendChild(b);
      }
    }

    grid.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b || b.disabled) return;
      var t = +b.value, i = picked.indexOf(t);
      if (i > -1) picked.splice(i, 1);
      else if (picked.length === 3) { showHint(T.max); return; }
      else picked.push(t);
      picked.sort(function (x, y) { return x - y; });
      b.setAttribute("aria-pressed", i === -1);
      status.textContent = "";
      showHint();
    });
    prev.addEventListener("click", function () { offset--; draw(); });
    next.addEventListener("click", function () { offset++; draw(); });
    form.addEventListener("change", function (e) {
      status.textContent = "";
      if (e.target.name !== "consulta" && e.target.name !== "horario") return;
      picked = picked.filter(function (t) { return works(new Date(t)); });
      draw(); showHint();
    });

    // «Reservar cita» de cada consulta: llega con esa consulta ya marcada
    document.querySelectorAll("[data-consulta]").forEach(function (a) {
      a.addEventListener("click", function () {
        var r = form.querySelector('[name=consulta][value="' + a.getAttribute("data-consulta") + '"]');
        r.checked = true;
        r.dispatchEvent(new Event("change", { bubbles: true }));
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.nombre;
      var bad = !place() ? [T.needPlace, form.elements.consulta[0]]
        : !picked.length ? [T.needDay, grid.querySelector("button:not(:disabled)") || next]
        : !name.value.trim() ? [T.needName, name] : null;
      name.setAttribute("aria-invalid", !!bad && bad[1] === name);
      if (bad) {
        status.className = "form-status error";
        status.textContent = bad[0];
        bad[1].focus();
        return;
      }
      var m = T.bookMsg;
      openWa([m[0], "", m[1] + ": " + name.value.trim(), m[2] + ": " + place(), m[3] + ": " + form.elements.tipo.value,
        m[4] + ": " + names(), m[5] + ": " + form.elements.horario.value].join("\n"), status);
    });

    // Si a este mes apenas le quedan días, empezar por el siguiente
    draw();
    if (grid.querySelectorAll("button:not(:disabled)").length < 3) { offset = 1; draw(); }
    showHint();
  })();

  // Formulario de contacto (Web3Forms; sin clave, el mensaje sale por WhatsApp)
  var form = document.getElementById("contact-form");
  var status = form.querySelector(".form-status");
  var byWa = !cfg.web3formsKey;
  if (byWa) {
    form.querySelectorAll(".only-email").forEach(function (el) { el.remove(); });
    document.querySelector(".contact-head .btn").hidden = true;
    var intro = document.querySelector(".contact-head [data-wa]");
    intro.textContent = intro.getAttribute("data-wa");
    form.querySelector("button[type=submit]").textContent = T.sendWa;
  }
  var fields = form.querySelectorAll("[required]");

  function validate(el) {
    var msg = document.getElementById(el.getAttribute("aria-describedby"));
    var ok = el.checkValidity();
    el.setAttribute("aria-invalid", ok ? "false" : "true");
    if (msg) msg.textContent = ok ? "" : msg.getAttribute("data-msg");
    return ok;
  }
  fields.forEach(function (el) {
    var evt = el.type === "checkbox" ? "change" : "input";
    el.addEventListener(evt, function () {
      if (el.getAttribute("aria-invalid") === "true") validate(el);
    });
    if (el.type !== "checkbox") el.addEventListener("blur", function () { if (el.value) validate(el); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var firstBad = null;
    fields.forEach(function (el) { if (!validate(el) && !firstBad) firstBad = el; });
    if (firstBad) {
      firstBad.focus();
      return;
    }
    if (byWa) {
      var sel = form.elements.consulta;
      var lines = [T.askMsg[0], "", T.askMsg[1] + ": " + form.elements.nombre.value.trim()];
      if (sel.selectedIndex > 0) lines.push(T.askMsg[2] + ": " + sel.value);
      openWa(lines.concat("", form.elements.mensaje.value.trim()).join("\n"), status);
      return;
    }
    var data = new FormData(form);
    data.append("access_key", cfg.web3formsKey);
    data.append("subject", T.subject + data.get("nombre"));
    data.append("from_name", "Web Ailen García");
    var btn = form.querySelector("button");
    var label = btn.textContent;
    btn.disabled = true;
    btn.setAttribute("aria-busy", "true");
    btn.textContent = T.sending;
    status.textContent = "";
    status.className = "form-status";
    fetch("https://api.web3forms.com/submit", { method: "POST", body: data })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res.success) throw new Error(res.message);
        form.reset();
        status.textContent = T.ok;
        status.className = "form-status ok";
      })
      .catch(function () {
        status.textContent = T.error;
        status.className = "form-status error";
      })
      .finally(function () {
        btn.disabled = false;
        btn.removeAttribute("aria-busy");
        btn.textContent = label;
      });
  });
})();
