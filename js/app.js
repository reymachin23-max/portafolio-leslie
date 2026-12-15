/* =====================================================================
   Leslie Galicia — Portfolio application logic
   • Language switching (EN / DE / ES) without reload
   • Rendering of gallery, strengths, projects (carousel + case study)
     and certificates from js/data.js
   • Sticky navigation with active-section highlighting
   ===================================================================== */
(function () {
  "use strict";

  var I18N = window.I18N;
  var DATA = window.PORTFOLIO;
  var LANGS = ["en", "de", "es"];
  var STORAGE_KEY = "lg_portfolio_lang";
  var SECTION_IDS = ["about", "profile", "projects", "skills", "certificates", "education", "contact"];
  var CASE_SECTIONS = ["challenge", "objective", "solution", "results", "contribution", "learnings"];

  var currentLang = "en";
  var currentFilter = "all";
  var projectState = {}; // { [id]: { slide, tab, expanded } }
  var carousels = [];

  /* ---------------------------------------------------------------
     Helpers
     --------------------------------------------------------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Escapes text and highlights [Completar con ...] markers
  function fmt(str) {
    return escapeHtml(str).replace(/\[Completar con[^\]]*\]/g, function (m) {
      return '<mark class="todo">' + m + "</mark>";
    });
  }

  // UI string lookup
  function t(key) {
    var dict = I18N[currentLang] || I18N.en;
    if (dict[key] !== undefined) return dict[key];
    return I18N.en[key] !== undefined ? I18N.en[key] : key;
  }

  // Content lookup for { en, de, es } objects (strings or arrays)
  function tr(obj) {
    if (obj === null || obj === undefined) return "";
    if (typeof obj === "string" || Array.isArray(obj)) return obj;
    return obj[currentLang] !== undefined ? obj[currentLang] : obj.en;
  }

  var ICONS = {
    challenge: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v3.75m0 3.75h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>',
    objective: '<circle cx="12" cy="12" r="9" stroke-width="2"/><circle cx="12" cy="12" r="5" stroke-width="2"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
    solution: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>',
    results: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3v18h18M7 15l4-4 3 3 5-6"/>',
    contribution: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>',
    learnings: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>',
    adapt: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
    learn: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l9-5-9-5-9 5 9 5z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 14l6.16-3.422A12.083 12.083 0 0118.825 17.057 11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>',
    system: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>',
    language: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/>',
    badge: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>',
    award: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>',
    check: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 13l4 4L19 7"/>',
    arrowL: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M15 19l-7-7 7-7"/>',
    arrowR: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M9 5l7 7-7 7"/>',
    expand: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8V4h4M20 8V4h-4M4 16v4h4M20 16v4h-4"/>',
    file: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
    mail: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>',
    grid: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 5h6v6H4zM14 5h6v6h-6zM4 15h6v4H4zM14 15h6v4h-6z"/>',
    tabs: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h10"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "w-4 h-4") + '" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  /* ---------------------------------------------------------------
     Toast
     --------------------------------------------------------------- */
  var toastTimer;
  function showToast(msg) {
    var toast = $("#toast");
    $("#toastMessage").textContent = msg;
    toast.classList.remove("hidden");
    requestAnimationFrame(function () { toast.classList.remove("translate-y-4", "opacity-0"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add("translate-y-4", "opacity-0");
      setTimeout(function () { toast.classList.add("hidden"); }, 300);
    }, 2600);
  }

  /* ---------------------------------------------------------------
     Static translations
     --------------------------------------------------------------- */
  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t("meta.title");
    var meta = $('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("meta.description"));

    $all("[data-i18n]").forEach(function (el) {
      el.innerHTML = fmt(t(el.getAttribute("data-i18n")));
    });
    $all("[data-i18n-placeholder]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    $all("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    $all("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });
    $all(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === currentLang ? "true" : "false");
    });
  }

  /* ---------------------------------------------------------------
     About gallery
     --------------------------------------------------------------- */
  function renderGallery() {
    var grid = $("#personalGalleryGrid");
    if (!grid) return;
    grid.innerHTML = DATA.gallery.map(function (item) {
      var caption = tr(item.caption);
      var portrait = !!item.portrait;
      var hasBadge = !!item.badge;
      return (
        '<figure class="group relative rounded-xl overflow-hidden bg-slate-200 border border-slate-200 m-0 ' +
        (portrait ? "aspect-[3/4]" : "aspect-[4/3]") + '">' +
          '<img src="' + item.src + '" alt="' + escapeHtml(caption) + '" loading="lazy" decoding="async" class="absolute inset-0 w-full h-full object-cover ' +
          (hasBadge ? "object-[50%_40%]" : "object-center") + ' group-hover:scale-105 transition-transform duration-500" />' +
          '<figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/90 via-slate-900/45 to-transparent p-2.5 ' + (portrait ? "pt-8" : "") + '">' +
            (hasBadge ? '<span class="inline-flex items-center gap-1 mb-1 px-1.5 py-0.5 rounded bg-emerald-500/90 text-white font-mono text-[9px] font-bold uppercase tracking-wider">' + icon("badge", "w-3 h-3") + " " + escapeHtml(t("nav.certs")) + "</span>" : "") +
            '<p class="text-[11px] sm:text-xs font-medium text-white leading-tight">' + escapeHtml(caption) + "</p>" +
          "</figcaption>" +
        "</figure>"
      );
    }).join("");
  }

  /* ---------------------------------------------------------------
     Strengths
     --------------------------------------------------------------- */
  function renderStrengths() {
    var wrap = $("#strengthsGrid");
    if (!wrap) return;
    var accents = [
      { ring: "bg-brand-600/10 text-brand-600", bar: "from-brand-600 to-sky-400" },
      { ring: "bg-emerald-500/10 text-emerald-600", bar: "from-emerald-500 to-teal-400" },
      { ring: "bg-slate-900/10 text-slate-900", bar: "from-slate-900 to-brand-600" }
    ];
    wrap.innerHTML = DATA.strengths.map(function (s, i) {
      var a = accents[i % accents.length];
      return (
        '<article class="relative bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col overflow-hidden" data-reveal>' +
          '<div class="absolute top-0 inset-x-0 h-1 bg-gradient-to-r ' + a.bar + '"></div>' +
          '<div class="flex items-center justify-between mb-4">' +
            '<div class="w-11 h-11 rounded-xl ' + a.ring + ' flex items-center justify-center">' + icon(s.icon, "w-5 h-5") + "</div>" +
            '<span class="font-mono text-3xl font-bold text-slate-200">0' + (i + 1) + "</span>" +
          "</div>" +
          '<h4 class="text-lg font-bold text-slate-900">' + escapeHtml(tr(s.title)) + "</h4>" +
          '<p class="text-sm text-slate-600 leading-relaxed mt-2">' + fmt(tr(s.text)) + "</p>" +
          '<div class="mt-5">' +
            '<div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">' + escapeHtml(t("strengths.evidenceLabel")) + "</div>" +
            '<ul class="space-y-2 text-sm text-slate-700">' +
              tr(s.evidence).map(function (e) {
                return '<li class="flex gap-2"><span class="mt-0.5 shrink-0 text-emerald-600">' + icon("check", "w-4 h-4") + "</span><span>" + fmt(e) + "</span></li>";
              }).join("") +
            "</ul>" +
          "</div>" +
          '<div class="mt-auto pt-5">' +
            '<div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">' +
              '<div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-brand-700">' + escapeHtml(t("strengths.valueLabel")) + "</div>" +
              '<p class="text-sm text-slate-700 mt-1">' + fmt(tr(s.value)) + "</p>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------------------------------------------------------------
     Projects
     --------------------------------------------------------------- */
  function slideHtml(m, idx, total, title) {
    var label = escapeHtml(title + " — " + (idx + 1) + " / " + total);
    var inner = "";
    if (m.type === "image") {
      inner = '<img src="' + m.src + '" alt="' + label + '" loading="lazy" decoding="async" draggable="false" />';
    } else if (m.type === "video") {
      inner = '<video src="' + m.src + '" controls playsinline preload="metadata" aria-label="' + label + '"></video>' +
              '<span class="carousel-badge carousel-type">▶ ' + escapeHtml(t("carousel.video")) + "</span>";
    } else if (m.type === "youtube") {
      inner = '<button type="button" class="yt-facade" data-yt="' + m.id + '" aria-label="' + escapeHtml(t("carousel.play")) + " — " + label + '">' +
                '<img src="https://i.ytimg.com/vi/' + m.id + '/hqdefault.jpg" alt="" loading="lazy" draggable="false" class="absolute inset-0 w-full h-full" />' +
                '<span class="yt-play"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>' +
              "</button>" +
              '<span class="carousel-badge carousel-type">▶ YouTube</span>';
    }
    return '<figure class="carousel-slide" role="group" aria-roledescription="slide" aria-label="' + (idx + 1) + " / " + total + '">' + inner + "</figure>";
  }

  function carouselHtml(project, title) {
    var total = project.media.length;
    var slides = project.media.map(function (m, i) { return slideHtml(m, i, total, title); }).join("");
    var dots = project.media.map(function (m, i) {
      return '<button type="button" class="carousel-dot' + (m.type !== "image" ? " is-video" : "") + '" data-index="' + i + '" aria-label="' + escapeHtml(t("carousel.goTo")) + " " + (i + 1) + '"></button>';
    }).join("");
    return (
      '<div class="carousel" data-carousel aria-roledescription="carousel" aria-label="' + escapeHtml(title) + '">' +
        '<div class="carousel-track" tabindex="0">' + slides + "</div>" +
        '<button type="button" class="carousel-btn prev no-print" aria-label="' + escapeHtml(t("carousel.prev")) + '">' + icon("arrowL", "w-5 h-5") + "</button>" +
        '<button type="button" class="carousel-btn next no-print" aria-label="' + escapeHtml(t("carousel.next")) + '">' + icon("arrowR", "w-5 h-5") + "</button>" +
        '<span class="carousel-badge carousel-counter" aria-live="polite">1 / ' + total + "</span>" +
        '<button type="button" class="carousel-fs no-print hidden" aria-label="' + escapeHtml(t("carousel.fullscreen")) + '" title="' + escapeHtml(t("carousel.fullscreen")) + '">' + icon("expand", "w-4 h-4") + "</button>" +
      "</div>" +
      '<div class="flex items-center justify-between gap-3 no-print">' +
        '<div class="carousel-dots ' + (total <= 12 ? "is-centered" : "") + ' flex-1 min-w-0">' + dots + "</div>" +
      "</div>" +
      '<p class="mt-1 text-[11px] font-mono text-slate-400 flex items-center gap-1.5 no-print">' +
        '<svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 11.5V14m0-2.5v-6a1.5 1.5 0 113 0m-3 6a1.5 1.5 0 00-3 0v2a7.5 7.5 0 0015 0v-5a1.5 1.5 0 00-3 0m-6-3V11m0-5.5v-1a1.5 1.5 0 013 0v1m0 0V11m0-5.5a1.5 1.5 0 013 0v3m0 0V11"/></svg>' +
        escapeHtml(t("carousel.hint")) + " • " + total + " " + escapeHtml(t("projects.media")) +
      "</p>"
    );
  }

  function caseStudyHtml(project, st) {
    var cs = project.caseStudy;
    var pid = project.id;
    var tabs = CASE_SECTIONS.map(function (key, i) {
      var selected = st.tab === i;
      return '<button type="button" role="tab" class="cs-tab" id="tab-' + pid + "-" + key + '" aria-controls="panel-' + pid + "-" + key + '" aria-selected="' + selected + '" tabindex="' + (selected ? "0" : "-1") + '" data-tab="' + i + '">' +
               '<span class="cs-num">0' + (i + 1) + "</span>" + escapeHtml(t("cs." + key)) +
             "</button>";
    }).join("");

    function list(items) {
      return '<ul class="cs-list space-y-2.5 text-sm text-slate-700 leading-relaxed">' +
        tr(items).map(function (b) { return "<li>" + fmt(b) + "</li>"; }).join("") + "</ul>";
    }

    var panels = CASE_SECTIONS.map(function (key, i) {
      return '<div class="cs-panel" role="tabpanel" id="panel-' + pid + "-" + key + '" aria-labelledby="tab-' + pid + "-" + key + '"' + (st.tab === i ? "" : " hidden") + ">" +
               '<div class="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 p-5 rounded-2xl bg-slate-50 border border-slate-200">' +
                 '<div class="md:col-span-3 flex md:flex-col items-center md:items-start gap-3">' +
                   '<div class="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">' + icon(key, "w-5 h-5") + "</div>" +
                   "<div>" +
                     '<div class="font-mono text-[11px] text-brand-700 font-semibold">0' + (i + 1) + " / 06</div>" +
                     '<h4 class="font-bold text-slate-900">' + escapeHtml(t("cs." + key)) + "</h4>" +
                   "</div>" +
                 "</div>" +
                 '<div class="md:col-span-9">' + list(cs[key]) + "</div>" +
               "</div>" +
             "</div>";
    }).join("");

    var cards = CASE_SECTIONS.map(function (key, i) {
      return '<div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">' +
               '<div class="flex items-center gap-2.5 mb-3">' +
                 '<div class="w-8 h-8 rounded-lg bg-brand-600 text-white flex items-center justify-center shrink-0">' + icon(key, "w-4 h-4") + "</div>" +
                 '<h4 class="font-bold text-slate-900 text-sm"><span class="font-mono text-brand-600 mr-1">0' + (i + 1) + "</span>" + escapeHtml(t("cs." + key)) + "</h4>" +
               "</div>" +
               list(cs[key]) +
             "</div>";
    }).join("");

    return (
      '<div class="case-study mt-6 pt-6 border-t border-slate-200' + (st.expanded ? " is-expanded" : "") + '">' +
        '<div class="flex flex-wrap items-center justify-between gap-3 mb-4">' +
          '<span class="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">' + escapeHtml(t("projects.caseStudy")) + "</span>" +
          '<button type="button" class="cs-toggle no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-brand-700 bg-brand-50 border border-brand-100 hover:bg-brand-100 transition-colors" aria-expanded="' + st.expanded + '">' +
            icon(st.expanded ? "tabs" : "grid", "w-3.5 h-3.5") +
            "<span>" + escapeHtml(st.expanded ? t("projects.showTabs") : t("projects.showAll")) + "</span>" +
          "</button>" +
        "</div>" +
        '<div class="cs-tabs" role="tablist" aria-label="' + escapeHtml(t("projects.caseStudy")) + '">' + tabs + "</div>" +
        '<div class="cs-panel-wrap mt-4">' + panels + "</div>" +
        '<div class="cs-grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">' + cards + "</div>" +
      "</div>"
    );
  }

  function renderProjects() {
    var list = $("#projectsList");
    if (!list) return;
    carousels.forEach(function (c) { c.destroy(); });
    carousels = [];

    list.innerHTML = DATA.projects.map(function (project, idx) {
      var st = projectState[project.id] || (projectState[project.id] = { slide: 0, tab: 0, expanded: false });
      var title = tr(project.title);
      var visible = currentFilter === "all" || project.category === currentFilter;
      return (
        '<article id="project-' + project.id + '" class="project-article bg-white rounded-3xl border border-slate-200 shadow-sm p-4 sm:p-6 lg:p-8" data-category="' + project.category + '"' + (visible ? "" : " hidden") + ">" +
          '<div class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">' +
            '<div class="lg:col-span-7 min-w-0">' + carouselHtml(project, title) + "</div>" +
            '<div class="lg:col-span-5 flex flex-col gap-4">' +
              '<div class="flex flex-wrap items-center gap-2">' +
                '<span class="px-2 py-1 rounded-md bg-slate-100 text-slate-500 font-mono text-[11px] font-semibold">P-0' + (idx + 1) + "</span>" +
                '<span class="px-2.5 py-1 rounded-md bg-slate-900 text-white font-mono text-[11px] font-semibold">' + escapeHtml(project.date) + "</span>" +
                '<span class="px-2.5 py-1 rounded-md bg-brand-600 text-white text-[11px] font-semibold">' + escapeHtml(tr(project.partner)) + "</span>" +
              "</div>" +
              "<div>" +
                '<h3 class="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">' + escapeHtml(title) + "</h3>" +
                '<div class="inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 font-mono text-xs font-semibold">' +
                  icon("results", "w-3.5 h-3.5") + escapeHtml(tr(project.metric)) +
                "</div>" +
              "</div>" +
              '<p class="text-sm sm:text-[15px] text-slate-600 leading-relaxed">' + fmt(tr(project.summary)) + "</p>" +
              '<div class="pt-3 border-t border-slate-100">' +
                '<div class="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">' + escapeHtml(t("projects.tools")) + "</div>" +
                '<div class="flex flex-wrap gap-1.5">' +
                  project.tools.map(function (tool) { return '<span class="px-2 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700 font-mono text-[11px]">' + escapeHtml(tool) + "</span>"; }).join("") +
                "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          caseStudyHtml(project, st) +
        "</article>"
      );
    }).join("");

    $all(".project-article", list).forEach(function (article) {
      var pid = article.id.replace("project-", "");
      var st = projectState[pid];
      var root = $("[data-carousel]", article);
      var dots = $(".carousel-dots", article);
      carousels.push(createCarousel(root, dots, st.slide, function (i) { st.slide = i; }));
      bindCaseStudy(article, st);
    });

    updateFilterButtons();
  }

  function bindCaseStudy(article, st) {
    var cs = $(".case-study", article);
    var tabs = $all(".cs-tab", cs);
    var panels = $all(".cs-panel", cs);

    function select(i, focus) {
      st.tab = i;
      tabs.forEach(function (tab, j) {
        tab.setAttribute("aria-selected", j === i ? "true" : "false");
        tab.setAttribute("tabindex", j === i ? "0" : "-1");
      });
      panels.forEach(function (p, j) { p.hidden = j !== i; });
      var tabsWrap = $(".cs-tabs", cs);
      var active = tabs[i];
      // keep active tab visible in the horizontal tab bar without moving the page
      var left = active.offsetLeft - tabsWrap.offsetLeft;
      if (left < tabsWrap.scrollLeft || left + active.offsetWidth > tabsWrap.scrollLeft + tabsWrap.clientWidth) {
        tabsWrap.scrollTo({ left: left - 12, behavior: "smooth" });
      }
      if (focus) active.focus({ preventScroll: true });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(i, false); });
      tab.addEventListener("keydown", function (e) {
        var n = tabs.length;
        if (e.key === "ArrowRight") { e.preventDefault(); select((i + 1) % n, true); }
        else if (e.key === "ArrowLeft") { e.preventDefault(); select((i - 1 + n) % n, true); }
        else if (e.key === "Home") { e.preventDefault(); select(0, true); }
        else if (e.key === "End") { e.preventDefault(); select(n - 1, true); }
      });
    });

    var toggle = $(".cs-toggle", cs);
    toggle.addEventListener("click", function () {
      st.expanded = !st.expanded;
      cs.classList.toggle("is-expanded", st.expanded);
      toggle.setAttribute("aria-expanded", st.expanded ? "true" : "false");
      toggle.innerHTML = icon(st.expanded ? "tabs" : "grid", "w-3.5 h-3.5") +
        "<span>" + escapeHtml(st.expanded ? t("projects.showTabs") : t("projects.showAll")) + "</span>";
    });
  }

  function filterProjects(category) {
    currentFilter = category;
    $all(".project-article").forEach(function (a) {
      var show = category === "all" || a.getAttribute("data-category") === category;
      a.hidden = !show;
    });
    updateFilterButtons();
    // re-align carousels that became visible
    carousels.forEach(function (c) { c.realign(); });
  }

  function updateFilterButtons() {
    $all(".filter-btn").forEach(function (btn) {
      var f = btn.getAttribute("data-filter");
      btn.setAttribute("aria-pressed", f === currentFilter ? "true" : "false");
      var count = f === "all" ? DATA.projects.length : DATA.projects.filter(function (p) { return p.category === f; }).length;
      var c = $(".filter-count", btn);
      if (c) c.textContent = "(" + count + ")";
    });
  }

  /* ---------------------------------------------------------------
     Carousel (scroll-snap + pointer drag + arrows + dots + keyboard)
     --------------------------------------------------------------- */
  function createCarousel(root, dotsWrap, startIndex, onChange) {
    var track = $(".carousel-track", root);
    var slides = Array.prototype.slice.call(track.children);
    var prevBtn = $(".carousel-btn.prev", root);
    var nextBtn = $(".carousel-btn.next", root);
    var counter = $(".carousel-counter", root);
    var fsBtn = $(".carousel-fs", root);
    var dots = $all(".carousel-dot", dotsWrap);
    var total = slides.length;
    var index = -1;
    var rafId = null;
    var drag = null;
    var suppressClick = false;
    var listeners = [];

    function on(el, ev, fn, opts) { el.addEventListener(ev, fn, opts); listeners.push([el, ev, fn, opts]); }
    function width() { return track.clientWidth || 1; }
    function clamp(i) { return Math.max(0, Math.min(total - 1, i)); }

    function resetMedia(except) {
      slides.forEach(function (slide, i) {
        if (i === except) return;
        var v = $("video", slide);
        if (v && !v.paused) v.pause();
        var iframe = $("iframe[data-yt]", slide);
        if (iframe) {
          var id = iframe.getAttribute("data-yt");
          iframe.parentNode.innerHTML =
            '<button type="button" class="yt-facade" data-yt="' + id + '" aria-label="' + escapeHtml(t("carousel.play")) + '">' +
              '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy" draggable="false" class="absolute inset-0 w-full h-full" />' +
              '<span class="yt-play"><svg class="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>' +
            "</button>" +
            '<span class="carousel-badge carousel-type">▶ YouTube</span>';
        }
      });
    }

    function setIndex(i) {
      i = clamp(i);
      if (i === index) return;
      index = i;
      counter.textContent = (i + 1) + " / " + total;
      prevBtn.disabled = i === 0;
      nextBtn.disabled = i === total - 1;
      dots.forEach(function (d, j) {
        if (j === i) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      // keep active dot visible inside the dots strip (without scrolling the page)
      var dot = dots[i];
      if (dot && dotsWrap.scrollWidth > dotsWrap.clientWidth) {
        var target = dot.offsetLeft - dotsWrap.offsetLeft - dotsWrap.clientWidth / 2 + dot.offsetWidth / 2;
        dotsWrap.scrollTo({ left: target, behavior: "smooth" });
      }
      resetMedia(i);
      if (onChange) onChange(i);
    }

    // Jump without animation (CSS scroll-behavior is temporarily disabled)
    function jumpTo(left) {
      track.style.scrollBehavior = "auto";
      track.style.scrollSnapType = "none";
      track.scrollLeft = left;
      requestAnimationFrame(function () {
        track.style.scrollBehavior = "";
        track.style.scrollSnapType = "";
      });
    }

    function goTo(i, smooth) {
      i = clamp(i);
      if (smooth === false) jumpTo(i * width());
      else track.scrollTo({ left: i * width(), behavior: "smooth" });
      setIndex(i);
    }

    function realign() {
      if (!track.clientWidth) return;
      jumpTo(Math.max(index, 0) * width());
    }

    on(prevBtn, "click", function () { goTo(index - 1); });
    on(nextBtn, "click", function () { goTo(index + 1); });
    dots.forEach(function (d) {
      on(d, "click", function () { goTo(parseInt(d.getAttribute("data-index"), 10)); });
    });

    on(track, "scroll", function () {
      if (rafId) return;
      rafId = requestAnimationFrame(function () {
        rafId = null;
        if (drag && drag.moved) return;
        setIndex(Math.round(track.scrollLeft / width()));
      });
    }, { passive: true });

    on(track, "keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); goTo(index + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); goTo(index - 1); }
      else if (e.key === "Home") { e.preventDefault(); goTo(0); }
      else if (e.key === "End") { e.preventDefault(); goTo(total - 1); }
    });

    // Mouse drag (touch devices use native scroll-snap swiping)
    on(track, "pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target.closest("video, iframe")) return;
      drag = { x: e.clientX, left: track.scrollLeft, moved: false, id: e.pointerId };
    });
    on(window, "pointermove", function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 5) {
        drag.moved = true;
        track.classList.add("is-dragging");
      }
      if (drag.moved) {
        e.preventDefault();
        track.scrollLeft = drag.left - dx;
      }
    });
    function endDrag(e) {
      if (!drag || (e && e.pointerId !== drag.id)) return;
      var d = drag;
      drag = null;
      if (!d.moved) return;
      var dx = (e ? e.clientX : d.x) - d.x;
      var base = Math.round(d.left / width());
      var target = base;
      if (dx < -50) target = base + 1;
      else if (dx > 50) target = base - 1;
      track.classList.remove("is-dragging");
      suppressClick = true;
      setTimeout(function () { suppressClick = false; }, 60);
      goTo(target);
    }
    on(window, "pointerup", endDrag);
    on(window, "pointercancel", endDrag);
    on(track, "click", function (e) {
      if (suppressClick) { e.preventDefault(); e.stopPropagation(); return; }
      var facade = e.target.closest(".yt-facade");
      if (facade) {
        var id = facade.getAttribute("data-yt");
        var slide = facade.parentNode;
        slide.innerHTML = '<iframe data-yt="' + id + '" src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="YouTube video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
      }
    }, true);
    on(track, "dragstart", function (e) { e.preventDefault(); });

    // Fullscreen (where supported)
    var canFs = !!(root.requestFullscreen || root.webkitRequestFullscreen);
    if (canFs && fsBtn) {
      fsBtn.classList.remove("hidden");
      on(fsBtn, "click", function () {
        var fsEl = document.fullscreenElement || document.webkitFullscreenElement;
        if (fsEl) {
          (document.exitFullscreen || document.webkitExitFullscreen).call(document);
        } else {
          (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
        }
      });
    }

    var ro = null;
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(function () { realign(); });
      ro.observe(track);
    } else {
      on(window, "resize", realign);
    }

    // Initial position
    setIndex(startIndex || 0);
    requestAnimationFrame(realign);

    return {
      realign: realign,
      goTo: goTo,
      destroy: function () {
        listeners.forEach(function (l) { l[0].removeEventListener(l[1], l[2], l[3]); });
        if (ro) ro.disconnect();
        resetMedia(-1);
      }
    };
  }

  /* ---------------------------------------------------------------
     Certificates
     --------------------------------------------------------------- */
  function certCard(c, kind) {
    var statusMap = {
      verified: { label: t("certs.verified"), cls: "bg-emerald-50 text-emerald-700 border-emerald-200" },
      award: { label: t("certs.award"), cls: "bg-amber-50 text-amber-700 border-amber-200" },
      progress: { label: t("certs.inProgress"), cls: "bg-sky-50 text-sky-700 border-sky-200" },
      pending: { label: t("certs.pending"), cls: "bg-amber-50 text-amber-700 border-amber-200" }
    };
    var s = statusMap[c.status] || statusMap.verified;
    var accent = kind === "lang"
      ? "bg-emerald-500/10 text-emerald-600"
      : (kind === "recog" ? "bg-amber-500/10 text-amber-600" : "bg-brand-600/10 text-brand-600");
    var iconName = kind === "lang" ? "language" : (kind === "recog" ? "award" : "badge");
    var action = c.file
      ? '<a href="' + c.file + '" target="_blank" rel="noopener" class="inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-lg bg-slate-900 hover:bg-brand-600 text-white text-xs font-semibold transition-colors">' + icon("file", "w-4 h-4") + escapeHtml(t("certs.view")) + "</a>"
      : '<a href="#contact" class="inline-flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-semibold transition-colors">' + icon("mail", "w-4 h-4") + escapeHtml(t("certs.onRequest")) + "</a>";

    return (
      '<article class="bg-white rounded-2xl border ' + (c.status === "pending" ? "border-dashed border-slate-300" : "border-slate-200") + ' shadow-sm p-5 flex flex-col hover:shadow-md hover:border-brand-200 transition-all">' +
        '<div class="flex items-start justify-between gap-3 mb-4">' +
          '<div class="w-10 h-10 rounded-xl ' + accent + ' flex items-center justify-center shrink-0">' + icon(iconName, "w-5 h-5") + "</div>" +
          '<span class="px-2 py-0.5 rounded-full border text-[10px] font-mono font-bold uppercase tracking-wider ' + s.cls + '">' + escapeHtml(s.label) + "</span>" +
        "</div>" +
        '<h4 class="font-bold text-slate-900 leading-snug">' + fmt(tr(c.name)) + "</h4>" +
        '<dl class="mt-3 space-y-1.5 text-xs">' +
          '<div class="flex justify-between gap-3"><dt class="text-slate-500">' + escapeHtml(t("certs.issuer")) + '</dt><dd class="font-medium text-slate-800 text-right">' + fmt(tr(c.issuer)) + "</dd></div>" +
          '<div class="flex justify-between gap-3"><dt class="text-slate-500">' + escapeHtml(t("certs.level")) + '</dt><dd class="font-mono font-semibold text-brand-700 text-right">' + fmt(tr(c.level)) + "</dd></div>" +
          '<div class="flex justify-between gap-3"><dt class="text-slate-500">' + escapeHtml(t("certs.date")) + '</dt><dd class="font-mono text-slate-800 text-right">' + fmt(tr(c.date)) + "</dd></div>" +
        "</dl>" +
        '<p class="text-xs text-slate-600 leading-relaxed mt-3">' + fmt(tr(c.description)) + "</p>" +
        '<div class="mt-auto pt-4 no-print">' + action + "</div>" +
      "</article>"
    );
  }

  function renderCertificates() {
    var langGrid = $("#certLangGrid");
    var techGrid = $("#certTechGrid");
    var recogGrid = $("#certRecogGrid");
    var recogs = DATA.certificates.recognitions || [];
    if (langGrid) langGrid.innerHTML = DATA.certificates.languages.map(function (c) { return certCard(c, "lang"); }).join("");
    if (techGrid) techGrid.innerHTML = DATA.certificates.technical.map(function (c) { return certCard(c, "tech"); }).join("");
    if (recogGrid) recogGrid.innerHTML = recogs.map(function (c) { return certCard(c, "recog"); }).join("");
    var lc = $("#certLangCount"), tc = $("#certTechCount"), rc = $("#certRecogCount");
    if (lc) lc.textContent = DATA.certificates.languages.filter(function (c) { return c.status !== "pending"; }).length;
    if (tc) tc.textContent = DATA.certificates.technical.filter(function (c) { return c.status !== "pending"; }).length;
    if (rc) rc.textContent = recogs.filter(function (c) { return c.status !== "pending"; }).length;
  }

  /* ---------------------------------------------------------------
     Language
     --------------------------------------------------------------- */
  function setLanguage(lang, announce) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }
    applyStaticTranslations();
    renderGallery();
    renderStrengths();
    renderProjects();
    renderCertificates();
    observeReveal();
    if (announce) showToast(t("toast.lang"));
  }

  function detectLanguage() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q && LANGS.indexOf(q) !== -1) return q;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) { /* storage unavailable */ }
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) !== -1 ? nav : "en";
  }

  /* ---------------------------------------------------------------
     Navigation: active section, progress, mobile menu, back-to-top
     --------------------------------------------------------------- */
  function initNavigation() {
    var header = $("#siteHeader");
    var progress = $("#scrollProgress");
    var backTop = $("#backToTop");
    var menuBtn = $("#mobileMenuBtn");
    var menu = $("#mobileMenu");
    var links = $all("[data-nav]");
    var sections = SECTION_IDS.map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset;
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      header.classList.toggle("is-scrolled", y > 8);
      if (progress) progress.style.transform = "scaleX(" + (docH > 0 ? Math.min(1, y / docH) : 0) + ")";
      if (backTop) backTop.classList.toggle("is-visible", y > 700);

      var marker = y + header.offsetHeight + window.innerHeight * 0.3;
      var active = null;
      sections.forEach(function (s) { if (s.offsetTop <= marker) active = s.id; });
      if (docH > 0 && y >= docH - 4) active = sections[sections.length - 1].id;
      links.forEach(function (l) {
        var isActive = l.getAttribute("data-nav") === active;
        l.classList.toggle("is-active", isActive);
        if (isActive) l.setAttribute("aria-current", "location");
        else l.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", function () {
      update();
      if (window.innerWidth >= 1024) closeMenu();
    });

    function closeMenu() {
      menu.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    }
    menuBtn.addEventListener("click", function () {
      var open = menu.classList.toggle("hidden") === false;
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $all("a", menu).forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

    update();
  }

  /* ---------------------------------------------------------------
     Reveal-on-scroll (progressive: content is visible without JS)
     --------------------------------------------------------------- */
  var revealObserver = null;
  function observeReveal() {
    var els = $all("[data-reveal]:not(.is-visible)");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    }
    els.forEach(function (el) {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------------
     Contact
     --------------------------------------------------------------- */
  var EMAIL = "lesliegalicia1000@gmail.com";

  function copyEmail() {
    function done() { showToast(t("toast.copied")); }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(EMAIL).then(done, fallback);
    } else {
      fallback();
    }
    function fallback() {
      var input = document.createElement("input");
      input.value = EMAIL;
      document.body.appendChild(input);
      input.select();
      try { document.execCommand("copy"); } catch (e) { /* ignore */ }
      document.body.removeChild(input);
      done();
    }
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    var name = $("#contactName").value.trim();
    var topic = $("#contactTopic").value;
    var msg = $("#contactMsg").value.trim();
    var subject = encodeURIComponent("[Portfolio] " + topic + " — " + name);
    var body = encodeURIComponent(msg + "\n\n---\n" + t("contact.mailFooter"));
    window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
  }

  /* ---------------------------------------------------------------
     Init
     --------------------------------------------------------------- */
  function init() {
    $all(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-lang");
        if (lang !== currentLang) setLanguage(lang, true);
      });
    });
    $all(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { filterProjects(btn.getAttribute("data-filter")); });
    });
    var copyBtn = $("#copyEmailBtn");
    if (copyBtn) copyBtn.addEventListener("click", copyEmail);
    var form = $("#contactForm");
    if (form) form.addEventListener("submit", handleContactSubmit);
    var printBtn = $("#printBtn");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

    setLanguage(detectLanguage(), false);
    initNavigation();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
