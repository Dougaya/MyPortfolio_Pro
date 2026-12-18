/**
 * ============================================================================
 * LOGIQUE PRINCIPALE DU PORTFOLIO — js/main.js
 * ============================================================================
 * - Rendu du contenu depuis window.PORTFOLIO_DATA (FR / EN)
 * - Hero split avec carte code & strip technologies
 * - Grille À propos 2x2, cartes projets numérotées avec aperçus SVG
 * - Bascule langue FR <-> EN et thème sombre <-> clair
 */

(function () {
  "use strict";

  const dataRoot = window.PORTFOLIO_DATA;
  if (!dataRoot) return;

  const STORAGE_LANG_KEY = "portfolio_lang";
  const STORAGE_THEME_KEY = "portfolio_theme";

  let currentLang = getInitialLanguage();
  let revealObserver = null;
  let toastTimer = null;
  let catalogOpen = false;
  let sampleOrder = null;

  /* ------------------------------------------------------------------------
     UTILITAIRES DOM & ICÔNES SVG
     ------------------------------------------------------------------------ */
  function getInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "fr" || saved === "en") return saved;
    } catch (e) {}
    return "fr";
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function svgEl(tag, attrs) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs || {}).forEach(function (k) {
      node.setAttribute(k, attrs[k]);
    });
    return node;
  }

  function createSvgIcon(type) {
    const svg = svgEl("svg", {
      viewBox: "0 0 24 24",
      width: "16",
      height: "16",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });

    const shapes = {
      github: [
        svgEl("path", {
          d: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"
        })
      ],
      huggingface: [
        svgEl("circle", { cx: "12", cy: "12", r: "9" }),
        svgEl("path", { d: "M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" })
      ],
      kaggle: [svgEl("path", { d: "M6 4v16M6 13l7-7M9.5 10.5L16 20" })],
      email: [
        svgEl("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2" }),
        svgEl("polyline", { points: "3,7 12,13 21,7" })
      ],
      external: [
        svgEl("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }),
        svgEl("polyline", { points: "15 3 21 3 21 9" }),
        svgEl("line", { x1: "10", y1: "14", x2: "21", y2: "3" })
      ],
      "arrow-right": [
        svgEl("line", { x1: "5", y1: "12", x2: "19", y2: "12" }),
        svgEl("polyline", { points: "12 5 19 12 12 19" })
      ],
      sparkles: [
        svgEl("path", { d: "M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z" }),
        svgEl("path", { d: "M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" })
      ],
      chart: [
        svgEl("path", { d: "M3 3v18h18" }),
        svgEl("polyline", { points: "7 14 11 10 15 13 20 7" })
      ],
      mic: [
        svgEl("rect", { x: "9", y: "2", width: "6", height: "11", rx: "3" }),
        svgEl("path", { d: "M5 10a7 7 0 0 0 14 0M12 19v3M8 22h8" })
      ],
      cap: [
        svgEl("polygon", { points: "12 3 2 8 12 13 22 8 12 3" }),
        svgEl("path", { d: "M6 10.5v5.5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-5.5" })
      ],
      analytics: [
        svgEl("line", { x1: "18", y1: "20", x2: "18", y2: "10" }),
        svgEl("line", { x1: "12", y1: "20", x2: "12", y2: "4" }),
        svgEl("line", { x1: "6", y1: "20", x2: "6", y2: "14" })
      ],
      ml: [
        svgEl("circle", { cx: "6", cy: "6", r: "2" }),
        svgEl("circle", { cx: "6", cy: "18", r: "2" }),
        svgEl("circle", { cx: "18", cy: "12", r: "2" }),
        svgEl("line", { x1: "8", y1: "7", x2: "16", y2: "11" }),
        svgEl("line", { x1: "8", y1: "17", x2: "16", y2: "13" })
      ],
      math: [
        svgEl("path", { d: "M4 19h16M7 15l4-10 4 10M8.5 11.5h5" })
      ],
      ai: [
        svgEl("rect", { x: "4", y: "4", width: "16", height: "16", rx: "2" }),
        svgEl("path", { d: "M9 9h6v6H9z" })
      ],
      code: [
        svgEl("polyline", { points: "16 18 22 12 16 6" }),
        svgEl("polyline", { points: "8 6 2 12 8 18" })
      ],
      whatsapp: [
        svgEl("path", {
          d: "M20 11.5A8.5 8.5 0 0 1 7.2 18.7L4 20l1.4-3.1A8.5 8.5 0 1 1 20 11.5z"
        }),
        svgEl("path", { d: "M9.2 9.8c.3 1.8 1.6 3.2 3.3 3.6" })
      ],
      telegram: [
        svgEl("path", { d: "M22 2L11 13" }),
        svgEl("path", { d: "M22 2l-7 20-4-9-9-4 20-7z" })
      ]
    };

    (shapes[type] || []).forEach(function (node) {
      svg.appendChild(node);
    });
    return svg;
  }

  function createBrandLogo(type) {
    if (type === "github") {
      const wrap = el("span", "brand-logo-swap");
      const light = el("img", "brand-logo brand-logo--on-dark");
      light.src = "assets/icons/github.svg";
      light.alt = "";
      light.width = 22;
      light.height = 22;
      const dark = el("img", "brand-logo brand-logo--on-light");
      dark.src = "assets/icons/github-dark.svg";
      dark.alt = "";
      dark.width = 22;
      dark.height = 22;
      wrap.appendChild(light);
      wrap.appendChild(dark);
      return wrap;
    }

    const img = el("img", "brand-logo");
    img.src = "assets/icons/" + type + ".svg";
    img.alt = "";
    img.width = 22;
    img.height = 22;
    return img;
  }

  /**
   * Génère une miniature SVG stylisée (data-viz / UI) pour chaque carte projet
   */
  function createProjectPreviewSvg(visualType) {
    const svg = svgEl("svg", {
      viewBox: "0 0 260 120",
      class: "project-preview-svg",
      "aria-hidden": "true"
    });

    // Cadre fenêtre miniature
    svg.appendChild(
      svgEl("rect", {
        x: "6",
        y: "6",
        width: "248",
        height: "108",
        rx: "10",
        fill: "#0B1024",
        stroke: "rgba(139, 92, 246, 0.35)",
        "stroke-width": "1.2"
      })
    );

    if (visualType === "ml-chart") {
      svg.appendChild(svgEl("line", { x1: "24", y1: "92", x2: "236", y2: "92", stroke: "rgba(148,163,184,0.22)", "stroke-width": "1" }));
      svg.appendChild(svgEl("line", { x1: "24", y1: "64", x2: "236", y2: "64", stroke: "rgba(148,163,184,0.12)", "stroke-width": "1" }));
      svg.appendChild(svgEl("line", { x1: "24", y1: "36", x2: "236", y2: "36", stroke: "rgba(148,163,184,0.12)", "stroke-width": "1" }));
      svg.appendChild(
        svgEl("polygon", {
          points: "26,84 64,74 102,78 140,52 178,44 216,28 232,24 232,92 26,92",
          fill: "rgba(139, 92, 246, 0.22)"
        })
      );
      svg.appendChild(
        svgEl("polyline", {
          points: "26,84 64,74 102,78 140,52 178,44 216,28 232,24",
          fill: "none",
          stroke: "#8B5CF6",
          "stroke-width": "2.4",
          "stroke-linecap": "round",
          "stroke-linejoin": "round"
        })
      );
      [
        [64, 74],
        [140, 52],
        [216, 28]
      ].forEach(function (pt) {
        svg.appendChild(svgEl("circle", { cx: pt[0], cy: pt[1], r: "3.5", fill: "#38BDF8" }));
      });
    } else if (visualType === "huggingface") {
      // Grille 2x2 de cartes modèles IA
      [
        [20, 22, "#8B5CF6"],
        [134, 22, "#38BDF8"],
        [20, 66, "#10B981"],
        [134, 66, "#F59E0B"]
      ].forEach(function (card) {
        svg.appendChild(
          svgEl("rect", {
            x: card[0],
            y: card[1],
            width: "106",
            height: "36",
            rx: "6",
            fill: "rgba(255,255,255,0.04)",
            stroke: "rgba(148,163,184,0.22)"
          })
        );
        svg.appendChild(svgEl("circle", { cx: card[0] + 14, cy: card[1] + 18, r: "6", fill: card[2] }));
        svg.appendChild(svgEl("rect", { x: card[0] + 28, y: card[1] + 11, width: "54", height: "5", rx: "2.5", fill: "#E2E8F0" }));
        svg.appendChild(svgEl("rect", { x: card[0] + 28, y: card[1] + 21, width: "36", height: "4", rx: "2", fill: "rgba(148,163,184,0.45)" }));
      });
    } else if (visualType === "excel-bi") {
      // Barres analytiques + donut KPI
      const bars = [
        [28, 62, 30, "#6366F1"],
        [52, 46, 46, "#8B5CF6"],
        [76, 36, 56, "#38BDF8"],
        [100, 54, 38, "#8B5CF6"],
        [124, 30, 62, "#10B981"]
      ];
      bars.forEach(function (b) {
        svg.appendChild(svgEl("rect", { x: b[0], y: b[1], width: "16", height: b[2], rx: "4", fill: b[3] }));
      });
      svg.appendChild(svgEl("circle", { cx: "196", cy: "60", r: "26", fill: "none", stroke: "rgba(148,163,184,0.18)", "stroke-width": "8" }));
      svg.appendChild(
        svgEl("circle", {
          cx: "196",
          cy: "60",
          r: "26",
          fill: "none",
          stroke: "#8B5CF6",
          "stroke-width": "8",
          "stroke-dasharray": "110 164",
          "stroke-linecap": "round"
        })
      );
    } else if (visualType === "survey") {
      // Barres horizontales de distribution d'enquête
      [
        [26, 28, 172, "#8B5CF6"],
        [26, 48, 134, "#6366F1"],
        [26, 68, 152, "#38BDF8"],
        [26, 88, 96, "#10B981"]
      ].forEach(function (row) {
        svg.appendChild(svgEl("rect", { x: row[0], y: row[1], width: "208", height: "9", rx: "4.5", fill: "rgba(148,163,184,0.14)" }));
        svg.appendChild(svgEl("rect", { x: row[0], y: row[1], width: row[2], height: "9", rx: "4.5", fill: row[3] }));
      });
    } else {
      // N'ma SIM : badge carte ID + onde vocale
      svg.appendChild(svgEl("rect", { x: "22", y: "26", width: "92", height: "66", rx: "8", fill: "rgba(99,102,241,0.14)", stroke: "rgba(139,92,246,0.45)" }));
      svg.appendChild(svgEl("circle", { cx: "44", cy: "50", r: "10", fill: "#8B5CF6" }));
      svg.appendChild(svgEl("rect", { x: "62", y: "44", width: "40", height: "5", rx: "2.5", fill: "#E2E8F0" }));
      svg.appendChild(svgEl("rect", { x: "62", y: "54", width: "30", height: "4", rx: "2", fill: "#94A3B8" }));
      svg.appendChild(svgEl("rect", { x: "32", y: "72", width: "70", height: "6", rx: "3", fill: "#10B981" }));
      // Onde audio
      [140, 152, 164, 176, 188, 200, 212, 224].forEach(function (x, i) {
        const heights = [18, 34, 48, 28, 52, 36, 22, 30];
        const h = heights[i];
        svg.appendChild(
          svgEl("rect", {
            x: x,
            y: 60 - h / 2,
            width: "6",
            height: h,
            rx: "3",
            fill: i % 2 === 0 ? "#8B5CF6" : "#38BDF8"
          })
        );
      });
    }

    return svg;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.hidden = true;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     RENDU DU CONTENU DEPUIS PORTFOLIO_DATA
     ------------------------------------------------------------------------ */
  function renderPortfolio(lang) {
    const cfg = dataRoot.config;
    const t = dataRoot[lang];
    if (!t) return;

    document.documentElement.lang = lang;
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    // Navbar & boutons header
    document.getElementById("brand-name").textContent = cfg.shortName;
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      const key = link.getAttribute("data-nav");
      if (t.nav[key]) link.textContent = t.nav[key];
    });
    document.getElementById("header-cta-label").textContent = t.nav.cta;

    const langToggle = document.getElementById("lang-toggle");
    const langLabel = document.getElementById("lang-label");
    if (langToggle && langLabel) {
      langLabel.textContent = lang === "fr" ? "EN" : "FR";
      langToggle.setAttribute("aria-label", t.nav.langToggleLabel);
    }

    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", t.nav.themeToggleLabel);
    }

    // 1. Hero
    const photoEl = document.getElementById("hero-photo");
    if (photoEl) {
      photoEl.alt = t.hero.photoAlt;
      if (!photoEl.dataset.initialized) {
        photoEl.dataset.initialized = "true";
        photoEl.addEventListener("error", function () {
          if (photoEl.getAttribute("src") !== cfg.photoFallback) {
            photoEl.setAttribute("src", cfg.photoFallback);
          }
        });
        photoEl.setAttribute("src", cfg.photoPath);
      }
    }

    document.getElementById("hero-status-text").textContent = t.hero.statusBadge;
    document.getElementById("hero-location-text").textContent = t.hero.location;
    document.getElementById("hero-greeting").textContent = t.hero.greetingPrefix;
    document.getElementById("hero-name").textContent = cfg.name;
    document.getElementById("hero-title").textContent = t.hero.title;
    document.getElementById("hero-tagline").textContent = t.hero.tagline;
    document.getElementById("hero-primary-label").textContent = t.hero.primaryButton;
    document.getElementById("hero-cv-label").textContent = t.hero.cvButton;
    document.getElementById("hero-tech-label").textContent = t.hero.techLabel;

    const cvBtn = document.getElementById("hero-cv-btn");
    if (cvBtn) {
      cvBtn.setAttribute("href", cfg.cvPath);
      cvBtn.setAttribute("download", cfg.cvDownloadName);
    }

    // Strip technologies clés
    const techStrip = document.getElementById("hero-tech-strip");
    techStrip.innerHTML = "";
    cfg.techStrip.forEach(function (tech) {
      const badge = el("span", "tech-badge");
      if (tech.icon) {
        const logo = el("img", "tech-badge-logo");
        logo.src = tech.icon;
        logo.alt = "";
        logo.width = 20;
        logo.height = 20;
        logo.loading = "lazy";
        badge.appendChild(logo);
      }
      badge.appendChild(el("span", "", tech.label));
      techStrip.appendChild(badge);
    });

    // Carte code flottante
    document.getElementById("code-filename").textContent = t.hero.codeCardTitle;
    const codeBody = document.getElementById("code-body");
    codeBody.innerHTML = "";
    t.hero.codeLines.forEach(function (line, index) {
      if (line.type === "comment") {
        codeBody.appendChild(el("span", "code-comment", line.text));
      } else {
        codeBody.appendChild(el("span", "code-key", line.key));
        codeBody.appendChild(el("span", "code-eq", " = "));
        codeBody.appendChild(el("span", "code-val", line.val));
      }
      if (index < t.hero.codeLines.length - 1) {
        codeBody.appendChild(document.createTextNode("\n"));
      }
    });

    renderSocialPills(document.getElementById("hero-socials"), true);

    // 2. À propos (2 colonnes : texte + grille 2x2)
    document.getElementById("about-eyebrow").textContent = t.about.eyebrow;
    document.getElementById("about-heading").textContent = t.about.heading;
    document.getElementById("about-cta-label").textContent = t.about.ctaButton;

    const aboutBody = document.getElementById("about-body");
    aboutBody.innerHTML = "";
    t.about.paragraphs.forEach(function (paragraph) {
      aboutBody.appendChild(el("p", "", paragraph));
    });

    const highlightsWrap = document.getElementById("about-highlights");
    highlightsWrap.innerHTML = "";
    t.about.highlights.forEach(function (item) {
      const cell = el("div", "highlight-cell");
      const iconBox = el("div", "highlight-icon");
      iconBox.appendChild(createSvgIcon(item.icon));
      const textWrap = el("div");
      textWrap.appendChild(el("p", "highlight-value", item.value));
      textWrap.appendChild(el("p", "highlight-label", item.label));
      cell.appendChild(iconBox);
      cell.appendChild(textWrap);
      highlightsWrap.appendChild(cell);
    });

    // 3. Expérience
    document.getElementById("experience-eyebrow").textContent = t.experience.eyebrow;
    document.getElementById("experience-heading").textContent = t.experience.heading;
    const expList = document.getElementById("experience-list");
    expList.innerHTML = "";
    t.experience.items.forEach(function (item) {
      const card = el("article", "card exp-card reveal");
      const header = el("div", "exp-header");
      const titleGroup = el("div");
      titleGroup.appendChild(el("h3", "exp-role", item.role));
      titleGroup.appendChild(el("p", "exp-company", item.company));

      const meta = el("div", "exp-meta");
      meta.appendChild(el("span", "meta-chip", item.period));
      if (item.location) meta.appendChild(el("span", "meta-chip", item.location));

      header.appendChild(titleGroup);
      header.appendChild(meta);
      card.appendChild(header);

      const ul = el("ul", "exp-highlights");
      item.highlights.forEach(function (bullet) {
        ul.appendChild(el("li", "", bullet));
      });
      card.appendChild(ul);
      expList.appendChild(card);
    });

    // 4. Projets : 3 cartes au hasard, le reste s'ouvre dans le catalogue
    document.getElementById("projects-eyebrow").textContent = t.projects.eyebrow;
    document.getElementById("projects-heading").textContent = t.projects.heading;
    document.getElementById("projects-intro").textContent = t.projects.intro;
    const projectsGrid = document.getElementById("projects-grid");
    projectsGrid.innerHTML = "";
    const projectPool = flattenCatalogProjects(t);
    const previewProjects = sampleIndexes(projectPool.length)
      .slice(0, Math.min(3, projectPool.length))
      .map(function (index) {
        return projectPool[index];
      });
    previewProjects.forEach(function (project) {
      const card = el("article", "card project-card reveal");

      const preview = el("div", "project-preview");
      if (project.number) {
        preview.appendChild(el("span", "project-num", project.number));
      }
      mountProjectImage(preview, project);
      card.appendChild(preview);

      const body = el("div", "project-body");
      const top = el("div", "project-top");
      top.appendChild(el("h3", "project-title", project.title));
      if (project.period) {
        top.appendChild(el("span", "project-period", project.period));
      }
      body.appendChild(top);
      body.appendChild(el("p", "project-desc", project.description));

      if (project.tags && project.tags.length > 0) {
        const tagsWrap = el("div", "project-tags");
        project.tags.forEach(function (tag) {
          tagsWrap.appendChild(el("span", "tag-pill", tag));
        });
        body.appendChild(tagsWrap);
      }

      card.appendChild(body);

      const footer = el("div", "project-footer");
      if (project.link) {
        const link = el("a", "project-link");
        link.href = project.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.appendChild(document.createTextNode(project.linkLabel || t.projects.viewLinkLabel));
        link.appendChild(createSvgIcon("external"));
        footer.appendChild(link);
      }
      if (project.link2) {
        const link2 = el("a", "project-link");
        link2.href = project.link2;
        link2.target = "_blank";
        link2.rel = "noopener noreferrer";
        link2.appendChild(document.createTextNode(project.linkLabel2 || t.projects.viewLinkLabel));
        link2.appendChild(createSvgIcon("external"));
        footer.appendChild(link2);
      }
      if (!project.link) {
        const link = el("a", "project-link project-link-muted");
        link.href = "#contact";
        link.appendChild(document.createTextNode(t.projects.requestDetailsLabel));
        link.appendChild(createSvgIcon("arrow-right"));
        footer.appendChild(link);
      }

      card.appendChild(footer);
      projectsGrid.appendChild(card);
    });
    renderProjectsMoreButton(t);

    // 4b. Projets par type et par secteur
    renderCatalog(t);

    // 5. Compétences
    document.getElementById("skills-eyebrow").textContent = t.skills.eyebrow;
    document.getElementById("skills-heading").textContent = t.skills.heading;
    const skillsGrid = document.getElementById("skills-grid");
    skillsGrid.innerHTML = "";
    t.skills.categories.forEach(function (category) {
      const card = el("article", "card skill-card reveal");

      const head = el("div", "skill-cat-head");
      const iconBox = el("span", "skill-cat-icon");
      iconBox.appendChild(createSvgIcon(category.icon || "code"));
      head.appendChild(iconBox);
      head.appendChild(el("h3", "skill-cat-title", category.name));
      card.appendChild(head);

      const pills = el("div", "skill-pills");
      category.items.forEach(function (skill) {
        pills.appendChild(el("span", "skill-pill", skill));
      });

      card.appendChild(pills);
      skillsGrid.appendChild(card);
    });

    // 6. Formation et certifications
    document.getElementById("education-eyebrow").textContent = t.education.eyebrow;
    document.getElementById("education-heading").textContent = t.education.heading;
    const timeline = document.getElementById("education-timeline");
    timeline.innerHTML = "";
    t.education.items.forEach(function (edu) {
      const itemClass =
        edu.status === "in-progress"
          ? "timeline-item is-in-progress reveal"
          : "timeline-item reveal";
      const li = el("li", itemClass);
      li.appendChild(el("span", "timeline-dot"));

      const card = el("div", "card timeline-card");
      const top = el("div", "timeline-top");
      top.appendChild(el("h3", "timeline-title", edu.title));
      top.appendChild(el("span", "timeline-period", edu.period));
      card.appendChild(top);

      card.appendChild(el("p", "timeline-inst", edu.institution));
      if (edu.detail) {
        card.appendChild(el("p", "timeline-detail", edu.detail));
      }

      li.appendChild(card);
      timeline.appendChild(li);
    });

    // 7. Langues
    document.getElementById("languages-eyebrow").textContent = t.languages.eyebrow;
    document.getElementById("languages-heading").textContent = t.languages.heading;
    const languagesGrid = document.getElementById("languages-grid");
    languagesGrid.innerHTML = "";
    t.languages.items.forEach(function (language) {
      const card = el("div", "card lang-card reveal");
      card.appendChild(el("h3", "lang-name", language.name));
      card.appendChild(el("span", "lang-level", language.level));
      languagesGrid.appendChild(card);
    });

    // 8. Contact & Footer
    document.getElementById("contact-eyebrow").textContent = t.contact.eyebrow;
    document.getElementById("contact-heading").textContent = t.contact.heading;
    document.getElementById("contact-intro").textContent = t.contact.intro;
    document.getElementById("contact-email-label").textContent = t.contact.emailLabel;
    document.getElementById("copy-email-label").textContent = t.contact.copyEmailLabel;
    document.getElementById("contact-location-label").textContent = t.contact.locationLabel;
    document.getElementById("contact-location-value").textContent = t.hero.location;
    document.getElementById("contact-profiles-label").textContent = t.contact.profilesLabel;

    const emailLink = document.getElementById("contact-email-link");
    emailLink.href = "mailto:" + cfg.email;
    emailLink.textContent = cfg.email;

    renderSocialPills(document.getElementById("contact-profiles"), false);

    document.getElementById("form-name-label").textContent = t.contact.form.nameLabel;
    document.getElementById("form-name").placeholder = t.contact.form.namePlaceholder;
    document.getElementById("form-email-label").textContent = t.contact.form.emailLabel;
    document.getElementById("form-email").placeholder = t.contact.form.emailPlaceholder;
    document.getElementById("form-subject-label").textContent = t.contact.form.subjectLabel;
    document.getElementById("form-subject").placeholder = t.contact.form.subjectPlaceholder;
    document.getElementById("form-message-label").textContent = t.contact.form.messageLabel;
    document.getElementById("form-message").placeholder = t.contact.form.messagePlaceholder;
    document.getElementById("form-submit-label").textContent = t.contact.form.submitButton;

    document.getElementById("footer-copy").textContent = t.footer.copyright;
    document.getElementById("footer-top-label").textContent = t.footer.backToTop;

    observeReveals();
  }

  function renderSocialPills(container, includeEmail) {
    if (!container) return;
    const cfg = dataRoot.config;
    container.innerHTML = "";

    const items = [
      { label: "GitHub", url: cfg.links.github, icon: "github", external: true },
      { label: "Hugging Face", url: cfg.links.huggingface, icon: "huggingface", external: true },
      { label: "Kaggle", url: cfg.links.kaggle, icon: "kaggle", external: true }
    ];

    if (!includeEmail && cfg.links.whatsapp) {
      items.push({ label: "WhatsApp", url: cfg.links.whatsapp, icon: "whatsapp", external: true });
    }
    if (!includeEmail && cfg.links.linkedin) {
      items.push({ label: "LinkedIn", url: cfg.links.linkedin, icon: "linkedin", external: true });
    }

    if (includeEmail) {
      items.push({
        label: cfg.email,
        url: "mailto:" + cfg.email,
        icon: "email",
        external: false
      });
    }

    items.forEach(function (item) {
      const a = el("a", "social-pill");
      a.href = item.url;
      if (item.external) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      a.appendChild(item.icon === "email" ? createSvgIcon(item.icon) : createBrandLogo(item.icon));
      a.appendChild(el("span", "", item.label));
      container.appendChild(a);
    });
  }

  /* ------------------------------------------------------------------------
     CATALOGUE : PROJETS PAR TYPE PUIS PAR SECTEUR
     ------------------------------------------------------------------------ */
  function mountProjectImage(container, project) {
    const visualImageSources = {
      "ml-chart": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
      "excel-bi": "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
      survey: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=85",
      nmasim: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=85",
      huggingface: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85"
    };

    function showFallback() {
      container.classList.remove("has-photo");
      if (project.visual && !container.querySelector(".project-preview-svg")) {
        container.appendChild(createProjectPreviewSvg(project.visual));
      }
    }

    const spaceMatch = project.link && /^https:\/\/huggingface\.co\/spaces\/([^/]+)\/([^/?#]+)/.exec(project.link);
    const imageSource = project.image || (spaceMatch
      ? "https://cdn-thumbnails.huggingface.co/social-thumbnails/spaces/" + spaceMatch[1] + "/" + spaceMatch[2] + ".png"
      : "");
    const fallbackImageSource = visualImageSources[project.visual] || "";

    if (!imageSource) {
      showFallback();
      return;
    }

    const img = document.createElement("img");
    img.className = "project-photo";
    img.alt = project.title || "";
    img.src = imageSource;
    container.classList.add("has-photo");
    let triedFallbackImage = false;
    img.addEventListener("error", function () {
      if (fallbackImageSource && !triedFallbackImage && img.src !== fallbackImageSource) {
        triedFallbackImage = true;
        img.src = fallbackImageSource;
        return;
      }
      img.remove();
      showFallback();
    });
    container.appendChild(img);
  }

  function flattenCatalogProjects(t) {
    const list = [];
    const types = (t.catalog && t.catalog.types) || [];
    types.forEach(function (type) {
      (type.sectors || []).forEach(function (sector) {
        (sector.items || []).forEach(function (project) {
          list.push(project);
        });
      });
    });
    if (list.length === 0) return (t.projects.items || []).slice();
    return list;
  }

  function sampleIndexes(count) {
    if (!sampleOrder || sampleOrder.length !== count) {
      sampleOrder = [];
      for (let i = 0; i < count; i += 1) sampleOrder.push(i);
      for (let i = sampleOrder.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        const swap = sampleOrder[i];
        sampleOrder[i] = sampleOrder[j];
        sampleOrder[j] = swap;
      }
    }
    return sampleOrder;
  }

  function applyCatalogVisibility() {
    const section = document.getElementById("project-catalog");
    if (section) section.hidden = !catalogOpen;
  }

  function renderProjectsMoreButton(t) {
    const actions = document.getElementById("projects-actions");
    if (!actions) return;
    actions.innerHTML = "";
    const pool = flattenCatalogProjects(t);
    if (pool.length <= 3) return;

    const btn = el("button", "btn btn-secondary");
    btn.type = "button";
    btn.textContent = catalogOpen ? t.projects.showLess : t.projects.showMore;
    btn.addEventListener("click", function () {
      catalogOpen = !catalogOpen;
      applyCatalogVisibility();
      btn.textContent = catalogOpen ? t.projects.showLess : t.projects.showMore;
      const target = document.getElementById(catalogOpen ? "project-catalog" : "projects");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    actions.appendChild(btn);
  }

  function appendProjectAction(footer, project, labels) {
    if (project.link) {
      const link = el("a", "project-link");
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.appendChild(document.createTextNode(project.linkLabel || labels.viewLinkLabel));
      link.appendChild(createSvgIcon("external"));
      footer.appendChild(link);
    }
    if (project.link2) {
      const link2 = el("a", "project-link");
      link2.href = project.link2;
      link2.target = "_blank";
      link2.rel = "noopener noreferrer";
      link2.appendChild(document.createTextNode(project.linkLabel2 || labels.viewLinkLabel));
      link2.appendChild(createSvgIcon("external"));
      footer.appendChild(link2);
      return;
    }
    if (!project.link) {
      const link = el("a", "project-link project-link-muted");
      link.href = "#contact";
      link.appendChild(document.createTextNode(labels.requestDetailsLabel));
      link.appendChild(createSvgIcon("arrow-right"));
      footer.appendChild(link);
    }
  }

  function renderCatalog(t) {
    const eyebrow = document.getElementById("catalog-eyebrow");
    const heading = document.getElementById("catalog-heading");
    const intro = document.getElementById("catalog-intro");
    const filters = document.getElementById("catalog-filters");
    const typesRoot = document.getElementById("catalog-types");
    if (!t.catalog || !filters || !typesRoot) return;

    eyebrow.textContent = t.catalog.eyebrow;
    heading.textContent = t.catalog.heading;
    intro.textContent = t.catalog.intro;
    filters.setAttribute("aria-label", t.catalog.filtersLabel);
    filters.innerHTML = "";
    typesRoot.innerHTML = "";

    const types = t.catalog.types || [];
    let activeId = "all";

    function sectorHasItems(sector) {
      return sector.items && sector.items.length > 0;
    }

    function paintFilters() {
      filters.innerHTML = "";
      const options = [{ id: "all", name: t.catalog.filterAll }].concat(
        types.map(function (type) {
          return { id: type.id, name: type.name };
        })
      );
      options.forEach(function (option) {
        const btn = el("button", "catalog-filter" + (option.id === activeId ? " is-active" : ""));
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", option.id === activeId ? "true" : "false");
        btn.textContent = option.name;
        btn.addEventListener("click", function () {
          activeId = option.id;
          paintFilters();
          paintTypes();
          observeReveals();
        });
        filters.appendChild(btn);
      });
    }

    function paintTypes() {
      typesRoot.innerHTML = "";
      const visible = types.filter(function (type) {
        return activeId === "all" || type.id === activeId;
      });
      const grid = el("div", "catalog-grid");

      visible.forEach(function (type) {
        (type.sectors || []).filter(sectorHasItems).forEach(function (sector) {
          sector.items.forEach(function (project) {
            const card = el("article", "card catalog-card");
            const preview = el("div", "project-preview catalog-thumb");
            mountProjectImage(preview, project);
            card.appendChild(preview);
            card.appendChild(el("p", "catalog-meta", type.name + " · " + sector.name));
            const top = el("div", "project-top");
            top.appendChild(el("h5", "project-title", project.title));
            if (project.period) top.appendChild(el("span", "project-period", project.period));
            card.appendChild(top);
            card.appendChild(el("p", "project-desc", project.description));

            if (project.tags && project.tags.length > 0) {
              const tagsWrap = el("div", "project-tags");
              project.tags.forEach(function (tag) {
                tagsWrap.appendChild(el("span", "tag-pill", tag));
              });
              card.appendChild(tagsWrap);
            }

            const footer = el("div", "project-footer");
            appendProjectAction(footer, project, t.projects);
            card.appendChild(footer);
            grid.appendChild(card);
          });
        });
      });

      if (!grid.childElementCount) {
        typesRoot.appendChild(el("p", "catalog-empty", t.catalog.emptyType));
        return;
      }
      typesRoot.appendChild(grid);
    }

    paintFilters();
    paintTypes();
    applyCatalogVisibility();
  }

  /* ------------------------------------------------------------------------
     ANIMATIONS AU SCROLL & SCROLL SPY
     ------------------------------------------------------------------------ */
  function observeReveals() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      targets.forEach(function (target) {
        target.classList.add("is-visible");
      });
      return;
    }

    if (revealObserver) revealObserver.disconnect();

    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );

    targets.forEach(function (target) {
      revealObserver.observe(target);
    });
  }

  function initScrollSpy() {
    if (!("IntersectionObserver" in window)) return;
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     INTERACTIONS UTILISATEUR
     ------------------------------------------------------------------------ */
  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;

    function applyThemeColor(theme) {
      const metaTheme = document.querySelector('meta[name="theme-color"]');
      if (metaTheme) {
        metaTheme.setAttribute("content", theme === "dark" ? "#060814" : "#F8FAFC");
      }
    }

    const initialTheme = document.documentElement.getAttribute("data-theme") || "dark";
    applyThemeColor(initialTheme);
    btn.setAttribute("aria-pressed", String(initialTheme === "dark"));

    btn.addEventListener("click", function () {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      applyThemeColor(next);
      btn.setAttribute("aria-pressed", String(next === "dark"));
      try {
        localStorage.setItem(STORAGE_THEME_KEY, next);
      } catch (error) {
        console.warn("Le thème ne pourra pas être mémorisé dans ce navigateur.", error);
      }
    });
  }

  function initLangToggle() {
    const btn = document.getElementById("lang-toggle");
    if (!btn) return;

    btn.addEventListener("click", function () {
      currentLang = currentLang === "fr" ? "en" : "fr";
      try {
        localStorage.setItem(STORAGE_LANG_KEY, currentLang);
      } catch (error) {
        console.warn("La langue ne pourra pas être mémorisée dans ce navigateur.", error);
      }
      renderPortfolio(currentLang);
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggleBtn || !drawer) return;

    function setOpen(open) {
      const navLabels = dataRoot[currentLang].nav;
      toggleBtn.setAttribute("aria-expanded", String(open));
      toggleBtn.setAttribute(
        "aria-label",
        open ? navLabels.menuCloseLabel : navLabels.menuOpenLabel
      );
      drawer.hidden = !open;
    }

    toggleBtn.addEventListener("click", function () {
      setOpen(toggleBtn.getAttribute("aria-expanded") !== "true");
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggleBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900 && !drawer.hidden) {
        setOpen(false);
      }
    });
  }

  function initCvCheck() {
    const cvBtn = document.getElementById("hero-cv-btn");
    if (!cvBtn) return;

    cvBtn.addEventListener("click", function (event) {
      if (window.location.protocol === "file:") return;
      event.preventDefault();
      const href = cvBtn.getAttribute("href");
      fetch(href, { method: "HEAD" })
        .then(function (response) {
          if (response.ok) {
            const tempLink = document.createElement("a");
            tempLink.href = href;
            tempLink.download = dataRoot.config.cvDownloadName;
            document.body.appendChild(tempLink);
            tempLink.click();
            document.body.removeChild(tempLink);
          } else {
            showToast(dataRoot[currentLang].hero.cvMissingAlert);
          }
        })
        .catch(function () {
          showToast(dataRoot[currentLang].hero.cvMissingAlert);
        });
    });
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    if (!btn) return;

    btn.addEventListener("click", function () {
      const email = dataRoot.config.email;
      const feedback = dataRoot[currentLang].contact.copiedFeedback;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showToast(feedback);
          })
          .catch(function () {
            if (!fallbackCopy(email)) showToast(dataRoot[currentLang].contact.copyErrorFeedback);
          });
      } else {
        if (!fallbackCopy(email)) showToast(dataRoot[currentLang].contact.copyErrorFeedback);
      }
    });
  }

  function fallbackCopy(text) {
    const input = document.createElement("textarea");
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    input.value = text;
    document.body.appendChild(input);
    input.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch (error) {
      console.warn("La copie dans le presse-papiers a échoué.", error);
    } finally {
      input.remove();
    }
    if (copied) showToast(dataRoot[currentLang].contact.copiedFeedback);
    return copied;
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("form-submit-btn");
    const submitLabel = document.getElementById("form-submit-label");
    if (!form || !statusEl || !submitBtn || !submitLabel) return;

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const formStrings = dataRoot[currentLang].contact.form;

      const name = document.getElementById("form-name").value.trim();
      const email = document.getElementById("form-email").value.trim();
      const subject = document.getElementById("form-subject").value.trim();
      const message = document.getElementById("form-message").value.trim();

      if (!form.checkValidity() || !name || !email || !subject || !message) {
        form.reportValidity();
        return;
      }

      statusEl.className = "form-status";
      statusEl.textContent = "";

      const endpoint = dataRoot.config.formspreeEndpoint;

      if (endpoint) {
        submitBtn.disabled = true;
        submitLabel.textContent = formStrings.sendingButton;

        fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({ name: name, email: email, subject: subject, message: message })
        })
          .then(function (response) {
            if (!response.ok) throw new Error("Form error");
            statusEl.classList.add("is-success");
            statusEl.textContent = formStrings.successMessage;
            form.reset();
          })
          .catch(function () {
            statusEl.classList.add("is-error");
            statusEl.textContent = formStrings.errorMessage;
          })
          .finally(function () {
            submitBtn.disabled = false;
            submitLabel.textContent = formStrings.submitButton;
          });
      } else {
        const body = name + " (" + email + ")\n\n" + message;
        const mailtoUrl =
          "mailto:" +
          encodeURIComponent(dataRoot.config.email) +
          "?subject=" +
          encodeURIComponent(subject) +
          "&body=" +
          encodeURIComponent(body);

        statusEl.classList.add("is-success");
        statusEl.textContent = formStrings.mailtoNotice;
        window.location.href = mailtoUrl;
      }
    });
  }

  /* ------------------------------------------------------------------------
     INITIALISATION
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href="#project-catalog"]').forEach(function (link) {
    link.addEventListener("click", function () {
      catalogOpen = true;
      applyCatalogVisibility();
      const btn = document.querySelector("#projects-actions button");
      const labels = dataRoot[currentLang] && dataRoot[currentLang].projects;
      if (btn && labels) btn.textContent = labels.showLess;
    });
  });

  renderPortfolio(currentLang);
  initThemeToggle();
  initLangToggle();
  initMobileMenu();
  initScrollSpy();
  initCvCheck();
  initCopyEmail();
  initContactForm();
})();
