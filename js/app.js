/* ============================================================================
   Əsas Tətbiq Məntiqi (app.js)
   - Multi-section Interactive Deck & Full-Page Scroll Rejimi
   - Klaviatura oxları (Left / Right) və Yan Naviqasiya
   - Timeline, Fon Neyman, Mürəkkəblik Sinifləri, Cədvəl, Kod & Lüğət
   - KaTeX Riyazi Render + Offline Fallback
============================================================================ */

(function () {
  "use strict";

  const DATA = window.DECK_DATA;
  let totalSections = 0;
  let currentIndex = 0;
  let viewMode = "deck"; // "deck" | "scroll"

  /* --------------------------------------------------------------------------
     DECK NAVIGATION & VIEW MODE
  -------------------------------------------------------------------------- */
  function initNavigation() {
    const sections = Array.from(document.querySelectorAll(".slide-section"));
    const navItems = Array.from(document.querySelectorAll(".nav-item"));
    const sidebarNav = document.getElementById("sidebarNav");
    const prevBtn = document.getElementById("prevSlideBtn");
    const nextBtn = document.getElementById("nextSlideBtn");
    const bottomPrevBtn = document.getElementById("bottomPrevBtn");
    const bottomNextBtn = document.getElementById("bottomNextBtn");
    const slideCounter = document.getElementById("slideCounter");
    const sidebarProgressText = document.getElementById("sidebarProgressText");
    const sidebarProgressFill = document.getElementById("sidebarProgressFill");
    const deckDots = document.getElementById("deckDots");
    const viewModeToggle = document.getElementById("viewModeToggle");
    const viewModeLabel = document.getElementById("viewModeLabel");

    const sidebar = document.getElementById("sidebar");
    const menuToggle = document.getElementById("menuToggle");
    const sidebarClose = document.getElementById("sidebarClose");
    const sidebarBackdrop = document.getElementById("sidebarBackdrop");

    function getTotalSections() {
      totalSections = sections.length || 1;
      return totalSections;
    }

    getTotalSections();

    // Build bottom dot indicators dynamically from DOM .slide-section elements
    if (deckDots) {
      deckDots.innerHTML = sections
        .map((_, idx) => `<button type="button" class="deck-dot ${idx === 0 ? "active" : ""}" data-dot="${idx}" aria-label="Slayd ${idx + 1}"></button>`)
        .join("");

      deckDots.querySelectorAll(".deck-dot").forEach((dot) => {
        dot.addEventListener("click", () => goToSection(Number(dot.dataset.dot)));
      });
    }

    function closeMobileMenu() {
      sidebar?.classList.remove("open");
      sidebarBackdrop?.classList.remove("open");
    }

    function openMobileMenu() {
      sidebar?.classList.add("open");
      sidebarBackdrop?.classList.add("open");
    }

    menuToggle?.addEventListener("click", openMobileMenu);
    sidebarClose?.addEventListener("click", closeMobileMenu);
    sidebarBackdrop?.addEventListener("click", closeMobileMenu);

    function scrollSidebarItemIntoView(activeBtn) {
      if (!sidebarNav || !activeBtn) return;
      const itemTop = activeBtn.offsetTop;
      const itemBottom = itemTop + activeBtn.offsetHeight;
      const viewTop = sidebarNav.scrollTop;
      const viewBottom = viewTop + sidebarNav.clientHeight;
      if (itemTop < viewTop) {
        sidebarNav.scrollTo({ top: Math.max(0, itemTop - 8), behavior: "smooth" });
      } else if (itemBottom > viewBottom) {
        sidebarNav.scrollTo({ top: itemBottom - sidebarNav.clientHeight + 8, behavior: "smooth" });
      }
    }

    function updateActiveIndicators(idx) {
      const total = getTotalSections();
      currentIndex = idx;
      const numStr = `${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
      if (slideCounter) slideCounter.textContent = numStr;
      if (sidebarProgressText) sidebarProgressText.textContent = numStr;
      if (sidebarProgressFill) sidebarProgressFill.style.width = `${((idx + 1) / total) * 100}%`;

      let activeNavBtn = null;
      navItems.forEach((btn, i) => {
        const target = btn.dataset.section !== undefined ? Number(btn.dataset.section) : i;
        const isActive = target === idx;
        btn.classList.toggle("active", isActive);
        if (isActive) activeNavBtn = btn;
      });
      scrollSidebarItemIntoView(activeNavBtn);

      if (deckDots) {
        deckDots.querySelectorAll(".deck-dot").forEach((dot, i) => dot.classList.toggle("active", i === idx));
      }

      const isFirst = idx <= 0;
      const isLast = idx >= total - 1;
      [prevBtn, bottomPrevBtn].forEach((b) => { if (b) b.disabled = isFirst; });
      [nextBtn, bottomNextBtn].forEach((b) => { if (b) b.disabled = isLast; });
    }

    function goToSection(idx, skipScroll) {
      const total = getTotalSections();
      const clamped = Math.max(0, Math.min(total - 1, idx));
      sections.forEach((sec, i) => sec.classList.toggle("active", i === clamped));
      updateActiveIndicators(clamped);
      closeMobileMenu();

      if (!skipScroll) {
        if (viewMode === "deck") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          sections[clamped]?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }

    navItems.forEach((btn, i) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const target = btn.dataset.section !== undefined ? Number(btn.dataset.section) : i;
        goToSection(Number.isNaN(target) ? i : target);
      });
    });

    [prevBtn, bottomPrevBtn].forEach((b) => b?.addEventListener("click", () => goToSection(currentIndex - 1)));
    [nextBtn, bottomNextBtn].forEach((b) => b?.addEventListener("click", () => goToSection(currentIndex + 1)));

    // Toggle between Deck (Slide) and Full-Page Scroll mode
    viewModeToggle?.addEventListener("click", () => {
      viewMode = viewMode === "deck" ? "scroll" : "deck";
      document.body.dataset.viewMode = viewMode;
      if (viewModeLabel) {
        viewModeLabel.textContent = viewMode === "deck" ? "Slayd Rejimi" : "Tam Səhifə";
      }
      if (viewMode === "scroll") {
        sections[currentIndex]?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        goToSection(currentIndex);
      }
    });

    // Keyboard Left / Right navigation (ignore when interacting with inputs/sliders)
    document.addEventListener("keydown", (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        goToSection(currentIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goToSection(currentIndex - 1);
      }
    });

    // Update active sidebar item while scrolling in scroll mode
    const observer = new IntersectionObserver(
      (entries) => {
        if (viewMode !== "scroll") return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target);
            if (idx !== -1) updateActiveIndicators(idx);
          }
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );
    sections.forEach((sec) => observer.observe(sec));

    goToSection(0, true);
  }

  /* --------------------------------------------------------------------------
     SECTION 1: INTERACTIVE HISTORICAL TIMELINE
  -------------------------------------------------------------------------- */
  function initTimeline() {
    const track = document.getElementById("timelineTrack");
    const detail = document.getElementById("timelineDetail");
    if (!track || !detail) return;

    function renderDetail(index) {
      const item = DATA.timeline[index];
      track.querySelectorAll(".tl-card").forEach((c, i) => {
        c.classList.toggle("active", i === index);
        c.setAttribute("aria-selected", String(i === index));
      });

      const eraTagClass = item.era === "classical" ? "tag-classical" : "tag-quantum";
      detail.innerHTML = `
        <div class="tl-detail-main">
          <span class="section-tag ${eraTagClass}">${item.year} · ${item.eraLabel}</span>
          <h4>${item.fullTitle}</h4>
          <p>${item.summary}</p>
        </div>
        <div class="tl-detail-impact ${item.era}">
          <span class="tl-impact-label">Niyə Vacibdir?</span>
          <p>${item.impact}</p>
        </div>
      `;
    }

    track.innerHTML = DATA.timeline
      .map(
        (item, idx) => `
        <button class="tl-card era-${item.era} ${idx === 0 ? "active" : ""}" role="tab" aria-selected="${idx === 0}" data-tl="${idx}">
          <span class="tl-year">${item.year}</span>
          <span class="tl-title">${item.shortTitle}</span>
        </button>`
      )
      .join("");

    track.querySelectorAll(".tl-card").forEach((btn) => {
      btn.addEventListener("click", () => renderDetail(Number(btn.dataset.tl)));
    });

    renderDetail(0);
  }

  /* --------------------------------------------------------------------------
     SECTION 2: VON NEUMANN ARCHITECTURE INSPECTOR
  -------------------------------------------------------------------------- */
  function initVonNeumannInspector() {
    const diagram = document.getElementById("vnDiagram");
    const inspector = document.getElementById("vnInspector");
    if (!diagram || !inspector) return;

    function selectNode(key) {
      const info = DATA.vonNeumann[key];
      if (!info) return;

      diagram.querySelectorAll(".vn-node").forEach((node) => {
        node.classList.toggle("active", node.dataset.vn === key);
      });

      inspector.innerHTML = `
        <span class="section-tag tag-classical">Seçilmiş Hissə</span>
        <h4>${info.title}</h4>
        <span class="vn-meta-pill">Sürət: ${info.latency}</span>
        <p>${info.desc}</p>
      `;
    }

    diagram.querySelectorAll(".vn-node").forEach((node) => {
      node.addEventListener("click", () => selectNode(node.dataset.vn));
    });

    selectNode("cu");
  }

  /* --------------------------------------------------------------------------
     SECTION 4: QUANTUM GATES REFERENCE CARDS
  -------------------------------------------------------------------------- */
  function renderQuantumGates() {
    const grid = document.getElementById("quantumGatesGrid");
    if (!grid || !DATA.quantumGates) return;

    grid.innerHTML = DATA.quantumGates
      .map(
        (g) => `
        <article class="qgate-card">
          <div class="qgate-top">
            <span class="qgate-symbol">${g.symbol}</span>
            <span class="qgate-type">${g.type}</span>
          </div>
          <h4>${g.name}</h4>
          <p>${g.desc}</p>
          <div class="qgate-action">${g.action}</div>
        </article>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     SECTION 5: PHYSICAL HARDWARE PLATFORMS
  -------------------------------------------------------------------------- */
  function renderHardwarePlatforms() {
    const grid = document.getElementById("hardwareGrid");
    if (!grid || !DATA.hardwarePlatforms) return;

    grid.innerHTML = DATA.hardwarePlatforms
      .map(
        (hw) => `
        <article class="hw-card">
          <div class="hw-head">
            <span class="card-kicker">${hw.subtitle}</span>
            <span class="hw-temp">${hw.temp}</span>
          </div>
          <h3>${hw.name}</h3>
          <p>${hw.desc}</p>
          <div class="hw-specs">
            ${hw.specs
              .map(([k, v]) => `<div class="hw-spec-row"><span>${k}:</span><span>${v}</span></div>`)
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     SECTION 6: COMPLEXITY CLASSES DIAGRAM INSPECTOR
  -------------------------------------------------------------------------- */
  function initComplexityInspector() {
    const regions = document.querySelectorAll(".cx-region");
    const inspector = document.getElementById("cxInspector");
    if (!regions.length || !inspector) return;

    function showClass(key) {
      const info = DATA.complexityClasses[key];
      if (!info) return;
      regions.forEach((el) => el.classList.toggle("active", el.dataset.cx === key));
      inspector.innerHTML = `
        <h4>${info.title}</h4>
        <p>${info.desc}</p>
      `;
    }

    regions.forEach((el) => {
      el.addEventListener("click", () => showClass(el.dataset.cx));
    });

    showClass("BQP");
  }

  /* --------------------------------------------------------------------------
     SECTION 7: QISKIT CODE COPY & SIMULATE EXECUTION
  -------------------------------------------------------------------------- */
  function initCodeBlockActions() {
    const codeDisplay = document.getElementById("qiskitCodeDisplay");
    const copyBtn = document.getElementById("copyCodeBtn");
    const runBtn = document.getElementById("runCodeSimBtn");
    const termText = document.getElementById("codeTerminalText");
    const runBadge = document.getElementById("codeSimRunBadge");
    const simResults = document.getElementById("codeSimResults");
    const simSummary = document.getElementById("codeSimSummary");

    const shotEls = {
      "00": document.getElementById("codeShot00"),
      "01": document.getElementById("codeShot01"),
      "10": document.getElementById("codeShot10"),
      "11": document.getElementById("codeShot11")
    };
    const pctEls = {
      "00": document.getElementById("codePct00"),
      "01": document.getElementById("codePct01"),
      "10": document.getElementById("codePct10"),
      "11": document.getElementById("codePct11")
    };
    const barEls = {
      "00": document.getElementById("codeBar00"),
      "01": document.getElementById("codeBar01"),
      "10": document.getElementById("codeBar10"),
      "11": document.getElementById("codeBar11")
    };

    // Fallback: populate bell_state_qiskit.py if code element is empty
    if (codeDisplay && !codeDisplay.textContent.trim() && DATA?.rawQiskitCode) {
      const esc = (s) =>
        s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      codeDisplay.innerHTML = DATA.rawQiskitCode
        .split("\n")
        .map((line, i) => {
          const ln = String(i + 1).padStart(2, "0");
          return `<span class="line"><span class="ln">${ln}</span>${esc(line)}</span>`;
        })
        .join("");
    }

    function getRawQiskitCode() {
      if (DATA?.rawQiskitCode) return DATA.rawQiskitCode;
      if (!codeDisplay) return "";
      const lines = Array.from(codeDisplay.querySelectorAll(".line"));
      if (lines.length) {
        return lines
          .map((lineEl) => {
            const clone = lineEl.cloneNode(true);
            clone.querySelectorAll(".ln").forEach((ln) => ln.remove());
            return clone.textContent;
          })
          .join("\n");
      }
      return codeDisplay.textContent.trim();
    }

    if (copyBtn) {
      const defaultCopyLabel = copyBtn.textContent.trim();
      let copyTimer = null;

      copyBtn.addEventListener("click", async () => {
        const text = getRawQiskitCode();
        let copied = false;

        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            copied = true;
          }
        } catch (_) {
          copied = false;
        }

        if (!copied) {
          const ta = document.createElement("textarea");
          ta.value = text;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.top = "0";
          ta.style.left = "-9999px";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          ta.setSelectionRange(0, text.length);
          try {
            copied = Boolean(document.execCommand("copy"));
          } catch (_) {
            copied = false;
          }
          document.body.removeChild(ta);
        }

        if (copyTimer) clearTimeout(copyTimer);
        copyBtn.classList.toggle("is-copied", copied);
        copyBtn.textContent = copied ? "✓ Kopyalandı!" : "Kopyalama dəstəklənmir";
        copyTimer = setTimeout(() => {
          copyBtn.classList.remove("is-copied");
          copyBtn.textContent = defaultCopyLabel;
          copyTimer = null;
        }, 2000);
      });
    }

    if (runBtn && termText) {
      let runCount = 0;
      let pulseTimer = null;

      runBtn.addEventListener("click", () => {
        const shots = 1024;
        runCount += 1;

        // Binomial sampling for ideal Bell state |Φ+⟩ = (|00⟩ + |11⟩) / √2
        let c00 = 0;
        for (let i = 0; i < shots; i++) {
          if (Math.random() < 0.5) c00++;
        }
        const c11 = shots - c00;
        const counts = { "00": c00, "01": 0, "10": 0, "11": c11 };

        const p00 = (c00 / shots) * 100;
        const p11 = (c11 / shots) * 100;

        termText.classList.remove("terminal-idle");
        termText.textContent =
          `1024 ölçmənin nəticəsi: {'00': ${c00}, '11': ${c11}}\n` +
          `# Nəticə: |00⟩ = ${p00.toFixed(1)}%, |11⟩ = ${p11.toFixed(1)}% (|01⟩ və |10⟩ = 0%)`;

        if (runBadge) {
          runBadge.classList.add("active");
          runBadge.textContent = `Sınaq #${runCount} · ${shots} ölçmə`;
        }

        if (simResults) {
          const wasHidden = simResults.classList.contains("hidden");
          simResults.classList.remove("hidden");

          // Update counts, percentages, and animated probability bars
          const applyBarValues = () => {
            Object.entries(counts).forEach(([ket, count]) => {
              const pct = (count / shots) * 100;
              if (shotEls[ket]) shotEls[ket].textContent = `${count} / ${shots}`;
              if (pctEls[ket]) pctEls[ket].textContent = `${pct.toFixed(1)}%`;
              if (barEls[ket]) barEls[ket].style.width = `${pct.toFixed(2)}%`;
            });
          };

          if (wasHidden) {
            // Start from 0% on first reveal so CSS bar fill animates smoothly
            Object.values(barEls).forEach((el) => {
              if (el) el.style.width = "0%";
            });
            requestAnimationFrame(() => {
              requestAnimationFrame(applyBarValues);
            });
          } else {
            applyBarValues();
          }

          if (pulseTimer) clearTimeout(pulseTimer);
          simResults.classList.remove("pulse");
          void simResults.offsetWidth;
          simResults.classList.add("pulse");
          pulseTimer = setTimeout(() => {
            simResults.classList.remove("pulse");
            pulseTimer = null;
          }, 550);
        }

        if (simSummary) {
          simSummary.textContent =
            `Sınaq #${runCount}: 1024 ölçmədən ${c00} dəfə 00 (${p00.toFixed(1)}%) və ${c11} dəfə 11 (${p11.toFixed(1)}%) çıxdı. İki kubit bir-birinə bağlı (dolaşıq) olduğu üçün heç vaxt 01 və ya 10 çıxmır!`;
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     SECTION 8: 9-CRITERIA COMPARISON TABLE (FILTER + HIGHLIGHT + INSIGHT)
  -------------------------------------------------------------------------- */
  function initComparisonTable() {
    const tbody = document.getElementById("comparisonTbody");
    const table = document.getElementById("comparisonTable");
    const catWrap = document.getElementById("compCategoryFilters");
    const hlWrap = document.getElementById("compHighlightToggles");
    if (!tbody || !table) return;

    let activeCat = "all";
    const expandedSet = new Set();

    function renderRows() {
      const filtered = DATA.comparisonRows.filter(
        (r) => activeCat === "all" || r.category === activeCat
      );

      tbody.innerHTML = filtered
        .map((row) => {
          const isOpen = expandedSet.has(row.criterion);
          return `
            <tr>
              <td>
                <div class="crit-name">
                  <span>${row.criterion}</span>
                  <span class="crit-cat-tag">${row.catLabel}</span>
                </div>
              </td>
              <td class="col-classical">${row.classical}</td>
              <td class="col-quantum">${row.quantum}</td>
              <td style="text-align:center;">
                <button class="row-detail-btn" data-crit="${row.criterion}" title="Qısa izahı göstər/gizlət">
                  ${isOpen ? "−" : "+"}
                </button>
              </td>
            </tr>
            ${
              isOpen
                ? `<tr class="insight-row"><td colspan="4"><strong>Qısa İzah:</strong> ${row.insight}</td></tr>`
                : ""
            }`;
        })
        .join("");

      tbody.querySelectorAll(".row-detail-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.crit;
          if (expandedSet.has(key)) expandedSet.delete(key);
          else expandedSet.add(key);
          renderRows();
        });
      });
    }

    catWrap?.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        catWrap.querySelectorAll(".chip-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderRows();
      });
    });

    hlWrap?.querySelectorAll(".chip-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.hl;
        hlWrap.querySelectorAll(".chip-btn").forEach((b) => b.classList.toggle("active", b === btn));
        table.classList.remove("hl-classical", "hl-quantum");
        if (mode === "classical") table.classList.add("hl-classical");
        if (mode === "quantum") table.classList.add("hl-quantum");
      });
    });

    renderRows();
  }

  /* --------------------------------------------------------------------------
     SECTION 10: SEARCHABLE GLOSSARY
  -------------------------------------------------------------------------- */
  function initGlossary() {
    const grid = document.getElementById("glossaryGrid");
    const input = document.getElementById("glossarySearch");
    const empty = document.getElementById("glossaryEmpty");
    if (!grid || !input) return;

    function normalizeAz(str) {
      return str
        .toLocaleLowerCase("az")
        .replace(/i̇/g, "i")
        .trim();
    }

    function render(query) {
      const q = normalizeAz(query || "");
      const matches = DATA.glossary.filter((item) => {
        if (!q) return true;
        return (
          normalizeAz(item.term).includes(q) ||
          normalizeAz(item.en).includes(q) ||
          normalizeAz(item.def).includes(q)
        );
      });

      grid.innerHTML = matches
        .map(
          (item) => `
          <article class="gloss-card">
            <div class="gloss-head">
              <span class="gloss-term">${item.term}</span>
              <span class="gloss-en">${item.en}</span>
            </div>
            <p>${item.def}</p>
          </article>`
        )
        .join("");

      empty.classList.toggle("hidden", matches.length > 0);
    }

    input.addEventListener("input", () => render(input.value));
    render("");
  }

  /* --------------------------------------------------------------------------
     KATEX MATH RENDERING WITH OFFLINE FALLBACK
  -------------------------------------------------------------------------- */
  function renderMathWithFallback() {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
      return;
    }

    // Graceful offline Unicode fallback if KaTeX CDN isn't loaded (e.g. no classroom internet)
    const replacements = [
      [/\\psi/g, "ψ"],
      [/\\alpha/g, "α"],
      [/\\beta/g, "β"],
      [/\\theta/g, "θ"],
      [/\\phi/g, "φ"],
      [/\\pi/g, "π"],
      [/\\Phi\^\{?\+\}?/g, "Φ⁺"],
      [/\\langle/g, "⟨"],
      [/\\rangle/g, "⟩"],
      [/\\subseteq/g, "⊆"],
      [/\\oplus/g, "⊕"],
      [/\\cdot/g, "·"],
      [/\\neq/g, "≠"],
      [/\\le/g, "≤"],
      [/\\sqrt\{([^}]+)\}/g, "√($1)"],
      [/\\frac\{([^}]+)\}\{([^}]+)\}/g, "($1)/($2)"],
      [/\\overline\{([^}]+)\}/g, "¬($1)"],
      [/\\xrightarrow\{([^}]+)\}/g, " —[$1]→ "],
      [/\\text\{([^}]+)\}/g, "$1"],
      [/\\cos\\!\s*\\left\(/g, "cos("],
      [/\\sin\\!\s*\\left\(/g, "sin("],
      [/\\left\(/g, "("],
      [/\\right\)/g, ")"],
      [/\\!/g, ""]
    ];

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && (node.nodeValue.includes("\\(") || node.nodeValue.includes("$$"))) {
        nodes.push(node);
      }
    }

    nodes.forEach((n) => {
      let text = n.nodeValue;
      text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, inner) => {
        let out = inner;
        replacements.forEach(([re, rep]) => { out = out.replace(re, rep); });
        return out.trim();
      });
      text = text.replace(/\\\(([\s\S]*?)\\\)/g, (_, inner) => {
        let out = inner;
        replacements.forEach(([re, rep]) => { out = out.replace(re, rep); });
        return out.trim();
      });
      n.nodeValue = text;
    });
  }

  /* --------------------------------------------------------------------------
     BOOTSTRAP
  -------------------------------------------------------------------------- */
  function init() {
    initNavigation();
    initTimeline();
    initVonNeumannInspector();
    renderQuantumGates();
    renderHardwarePlatforms();
    initComplexityInspector();
    initCodeBlockActions();
    initComparisonTable();
    initGlossary();

    if (window.Simulators) {
      window.Simulators.initAll();
    }

    // Allow deferred KaTeX scripts to finish loading
    if (document.readyState === "complete") {
      renderMathWithFallback();
    } else {
      window.addEventListener("load", renderMathWithFallback);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
